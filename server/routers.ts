import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure, adminProcedure } from "./_core/trpc";
import { z } from "zod";
import { generateReceiptNumber, createAdvertisement, getUserAdvertisements, getAdvertisementById, addPrintDate, getPrintDates, createReceipt, getReceiptByAdvertisementId, createReport, getUserReports, getReportsByDateRange, getAllUsers, updateUserPassword, updateUser, deleteUser, createUser } from "./db";
import { hashPassword } from "./_core/auth";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    login: publicProcedure
      .input(z.object({
        username: z.string().min(1, "نام کاربری الزامی است"),
        password: z.string().min(1, "رمز عبور الزامی است"),
      }))
      .mutation(async ({ ctx, input }) => {
        try {
          const { loginUser } = await import("./_core/auth");
          const result = await loginUser(input.username, input.password, ctx.res);
          
          if (!result.success) {
            throw new Error(result.error || "خطا در ورود");
          }
          
          return result.user;
        } catch (error) {
          console.error("[Login Error]", error);
          throw error;
        }
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  advertisements: router({
    create: protectedProcedure
      .input(z.object({
        issueDate: z.string(),
        advertiserName: z.string(),
        amountInWords: z.string(),
        amountInNumbers: z.number(),
        numberOfTimes: z.number(),
        subject: z.string(),
        orderNumber: z.string().optional(),
        signatureLocation: z.string().optional(),
        paymentMethod: z.enum(["نقدی", "چک", "رسید"]),
        printDates: z.array(z.string()),
      }))
      .mutation(async ({ ctx, input }) => {
        const receiptNumber = await generateReceiptNumber();
        await createAdvertisement({
          receiptNumber,
          issueDate: input.issueDate,
          advertiserName: input.advertiserName,
          amountInWords: input.amountInWords,
          amountInNumbers: input.amountInNumbers,
          numberOfTimes: input.numberOfTimes,
          subject: input.subject,
          orderNumber: input.orderNumber,
          signatureLocation: input.signatureLocation,
          paymentMethod: input.paymentMethod,
          userId: ctx.user.id,
        });
        
        // Get the newly created advertisement
        const ads = await getUserAdvertisements(ctx.user.id);
        const insertedAd = ads.length > 0 ? ads[0] : null;
        
        if (insertedAd) {
          for (const date of input.printDates) {
            await addPrintDate({
              advertisementId: insertedAd.id,
              printDate: date,
            });
          }
        }
        
        return insertedAd;
      }),
    
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return await getUserAdvertisements(ctx.user.id);
      }),
    
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await getAdvertisementById(input.id);
      }),
  }),
  
  printDates: router({
    getByAdvertisement: protectedProcedure
      .input(z.object({ advertisementId: z.number() }))
      .query(async ({ input }) => {
        return await getPrintDates(input.advertisementId);
      }),
  }),
  
  receipts: router({
    getByAdvertisement: protectedProcedure
      .input(z.object({ advertisementId: z.number() }))
      .query(async ({ input }) => {
        return await getReceiptByAdvertisementId(input.advertisementId);
      }),
    
    create: protectedProcedure
      .input(z.object({
        advertisementId: z.number(),
        receiptContent: z.string(),
        pdfUrl: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return await createReceipt({
          advertisementId: input.advertisementId,
          receiptContent: input.receiptContent,
          pdfUrl: input.pdfUrl,
        });
      }),
  }),
  
  reports: router({
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return await getUserReports(ctx.user.id);
      }),
    
    create: protectedProcedure
      .input(z.object({
        reportType: z.enum(["daily", "monthly", "yearly"]),
        reportDate: z.string(),
        totalAmount: z.number(),
        advertisementCount: z.number(),
        reportContent: z.string(),
        pdfUrl: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await createReport({
          reportType: input.reportType,
          reportDate: input.reportDate,
          totalAmount: input.totalAmount,
          advertisementCount: input.advertisementCount,
          reportContent: input.reportContent,
          pdfUrl: input.pdfUrl,
          userId: ctx.user.id,
        });
      }),
    
    getByDateRange: protectedProcedure
      .input(z.object({
        startDate: z.string(),
        endDate: z.string(),
      }))
      .query(async ({ ctx, input }) => {
        return await getReportsByDateRange(ctx.user.id, input.startDate, input.endDate);
      }),
  }),

  // مدیریت کاربران (فقط برای admin)
  users: router({
    list: adminProcedure.query(async () => {
      return await getAllUsers();
    }),

    create: adminProcedure
      .input(z.object({
        username: z.string().min(1, "نام کاربری الزامی است"),
        password: z.string().min(6, "رمز عبور باید حداقل 6 کاراکتر باشد"),
        name: z.string().optional(),
        email: z.string().email("ایمیل معتبر نیست").optional(),
        role: z.enum(["user", "admin"]).default("user"),
      }))
      .mutation(async ({ input }) => {
        // بررسی تکراری نبودن username
        const existingUser = await getUserByUsername(input.username);
        if (existingUser) {
          throw new Error("نام کاربری از قبل وجود دارد");
        }

        const hashedPassword = await hashPassword(input.password);
        await createUser({
          username: input.username,
          password: hashedPassword,
          name: input.name || null,
          email: input.email || null,
          role: input.role,
        });

        return { success: true };
      }),

    updatePassword: adminProcedure
      .input(z.object({
        userId: z.number(),
        newPassword: z.string().min(6, "رمز عبور باید حداقل 6 کاراکتر باشد"),
      }))
      .mutation(async ({ input }) => {
        const hashedPassword = await hashPassword(input.newPassword);
        await updateUserPassword(input.userId, hashedPassword);
        return { success: true };
      }),

    update: adminProcedure
      .input(z.object({
        userId: z.number(),
        name: z.string().optional(),
        email: z.string().email("ایمیل معتبر نیست").optional(),
        role: z.enum(["user", "admin"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { userId, ...data } = input;
        await updateUser(userId, data);
        return { success: true };
      }),

    delete: adminProcedure
      .input(z.object({ userId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        // جلوگیری از حذف خود کاربر
        if (input.userId === ctx.user.id) {
          throw new Error("نمی‌توانید حساب کاربری خود را حذف کنید");
        }
        await deleteUser(input.userId);
        return { success: true };
      }),

    // تغییر رمز عبور خود کاربر
    changeMyPassword: protectedProcedure
      .input(z.object({
        currentPassword: z.string().min(1, "رمز عبور فعلی الزامی است"),
        newPassword: z.string().min(6, "رمز عبور جدید باید حداقل 6 کاراکتر باشد"),
      }))
      .mutation(async ({ ctx, input }) => {
        const user = await getUserById(ctx.user.id);
        if (!user) {
          throw new Error("کاربر یافت نشد");
        }

        const { verifyPassword } = await import("./_core/auth");
        const isValid = await verifyPassword(input.currentPassword, user.password);
        
        if (!isValid) {
          throw new Error("رمز عبور فعلی اشتباه است");
        }

        const hashedPassword = await hashPassword(input.newPassword);
        await updateUserPassword(ctx.user.id, hashedPassword);
        
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
