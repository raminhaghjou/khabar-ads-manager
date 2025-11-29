var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/const.ts
var COOKIE_NAME, ONE_YEAR_MS, UNAUTHED_ERR_MSG, NOT_ADMIN_ERR_MSG;
var init_const = __esm({
  "shared/const.ts"() {
    "use strict";
    COOKIE_NAME = "app_session_id";
    ONE_YEAR_MS = 1e3 * 60 * 60 * 24 * 365;
    UNAUTHED_ERR_MSG = "Please login (10001)";
    NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";
  }
});

// server/_core/cookies.ts
function isSecureRequest(req) {
  if (req.protocol === "https") return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (!forwardedProto) return false;
  const protoList = Array.isArray(forwardedProto) ? forwardedProto : forwardedProto.split(",");
  return protoList.some((proto) => proto.trim().toLowerCase() === "https");
}
function getSessionCookieOptions(req) {
  return {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: isSecureRequest(req)
  };
}
var init_cookies = __esm({
  "server/_core/cookies.ts"() {
    "use strict";
  }
});

// server/_core/env.ts
var ENV;
var init_env = __esm({
  "server/_core/env.ts"() {
    "use strict";
    ENV = {
      appId: process.env.VITE_APP_ID ?? "",
      cookieSecret: process.env.JWT_SECRET ?? "",
      databaseUrl: process.env.DATABASE_URL ?? "",
      oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
      ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
      isProduction: process.env.NODE_ENV === "production",
      forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
      forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? ""
    };
  }
});

// drizzle/schema-mysql.ts
import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
var users, advertisements, printDates, receipts, reports, receiptCounter, usersRelations, advertisementsRelations, printDatesRelations, receiptsRelations, reportsRelations;
var init_schema_mysql = __esm({
  "drizzle/schema-mysql.ts"() {
    "use strict";
    users = mysqlTable("users", {
      /**
       * Surrogate primary key. Auto-incremented numeric value managed by the database.
       * Use this for relations between tables.
       */
      id: int("id").autoincrement().primaryKey(),
      /** Username for login - unique */
      username: varchar("username", { length: 64 }).notNull().unique(),
      /** Hashed password */
      password: varchar("password", { length: 255 }).notNull(),
      /** User display name */
      name: text("name"),
      /** User email */
      email: varchar("email", { length: 320 }),
      /** User role */
      role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
      lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
    });
    advertisements = mysqlTable("advertisements", {
      id: int("id").autoincrement().primaryKey(),
      receiptNumber: varchar("receiptNumber", { length: 20 }).notNull().unique(),
      // شماره قبض (قرمز رنگ)
      issueDate: varchar("issueDate", { length: 10 }).notNull(),
      // تاریخ صدور فاکتور (YYYY-MM-DD)
      advertiserName: text("advertiserName").notNull(),
      // نام صاحب اگهی
      amountInWords: text("amountInWords").notNull(),
      // مبلغ به حروف
      amountInNumbers: int("amountInNumbers").notNull(),
      // مبلغ به عدد (ریال)
      numberOfTimes: int("numberOfTimes").notNull(),
      // تعداد نوبت
      subject: text("subject").notNull(),
      // موضوع اگهی
      orderNumber: varchar("orderNumber", { length: 50 }),
      // شماره دستور
      signatureLocation: text("signatureLocation"),
      // جای امضا
      paymentMethod: mysqlEnum("paymentMethod", ["\u0646\u0642\u062F\u06CC", "\u0686\u06A9", "\u0631\u0633\u06CC\u062F"]).notNull(),
      // نحوه وصول
      userId: int("userId").notNull(),
      // کاربر ایجادکننده
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    printDates = mysqlTable("printDates", {
      id: int("id").autoincrement().primaryKey(),
      advertisementId: int("advertisementId").notNull(),
      // ارجاع به آگهی
      printDate: varchar("printDate", { length: 10 }).notNull(),
      // تاریخ چاپ (YYYY-MM-DD)
      createdAt: timestamp("createdAt").defaultNow().notNull()
    });
    receipts = mysqlTable("receipts", {
      id: int("id").autoincrement().primaryKey(),
      advertisementId: int("advertisementId").notNull(),
      // ارجاع به آگهی
      receiptContent: text("receiptContent").notNull(),
      // محتوای قبض (HTML)
      pdfUrl: varchar("pdfUrl", { length: 500 }),
      // URL فایل PDF
      createdAt: timestamp("createdAt").defaultNow().notNull()
    });
    reports = mysqlTable("reports", {
      id: int("id").autoincrement().primaryKey(),
      reportType: mysqlEnum("reportType", ["daily", "monthly", "yearly"]).notNull(),
      // نوع گزارش
      reportDate: varchar("reportDate", { length: 10 }).notNull(),
      // تاریخ گزارش
      totalAmount: int("totalAmount").notNull(),
      // مجموع مبلغ (ریال)
      advertisementCount: int("advertisementCount").notNull(),
      // تعداد آگهی‌ها
      reportContent: text("reportContent").notNull(),
      // محتوای گزارش (HTML)
      pdfUrl: varchar("pdfUrl", { length: 500 }),
      // URL فایل PDF
      userId: int("userId").notNull(),
      // کاربر ایجادکننده
      createdAt: timestamp("createdAt").defaultNow().notNull()
    });
    receiptCounter = mysqlTable("receiptCounter", {
      id: int("id").autoincrement().primaryKey(),
      lastNumber: int("lastNumber").default(0).notNull(),
      // آخرین شماره قبض
      year: int("year").notNull(),
      // سال
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    usersRelations = relations(users, ({ many }) => ({
      advertisements: many(advertisements),
      reports: many(reports)
    }));
    advertisementsRelations = relations(advertisements, ({ one, many }) => ({
      user: one(users, {
        fields: [advertisements.userId],
        references: [users.id]
      }),
      printDates: many(printDates),
      receipts: many(receipts)
    }));
    printDatesRelations = relations(printDates, ({ one }) => ({
      advertisement: one(advertisements, {
        fields: [printDates.advertisementId],
        references: [advertisements.id]
      })
    }));
    receiptsRelations = relations(receipts, ({ one }) => ({
      advertisement: one(advertisements, {
        fields: [receipts.advertisementId],
        references: [advertisements.id]
      })
    }));
    reportsRelations = relations(reports, ({ one }) => ({
      user: one(users, {
        fields: [reports.userId],
        references: [users.id]
      })
    }));
  }
});

// drizzle/schema.ts
var init_schema = __esm({
  "drizzle/schema.ts"() {
    "use strict";
    init_schema_mysql();
  }
});

// server/db.ts
import { eq, and, gte, lte, desc } from "drizzle-orm";
import { drizzle as drizzleMysql } from "drizzle-orm/mysql2";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import postgres from "postgres";
function detectDatabaseType() {
  const dbType = process.env.DATABASE_TYPE?.toLowerCase();
  if (dbType === "postgres" || dbType === "postgresql") {
    return "postgres";
  }
  const dbUrl = process.env.DATABASE_URL || "";
  if (dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://")) {
    return "postgres";
  }
  return "mysql";
}
async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _dbType = detectDatabaseType();
      if (_dbType === "postgres") {
        const client = postgres(process.env.DATABASE_URL);
        _db = drizzlePostgres(client);
        console.log("[Database] Connected to PostgreSQL");
      } else {
        _db = drizzleMysql(process.env.DATABASE_URL);
        console.log("[Database] Connected to MySQL");
      }
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}
async function getUserByUsername2(username) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return void 0;
  }
  const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getUserById2(id) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return void 0;
  }
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function createUser(user) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(users).values(user);
  return result;
}
async function updateUserLastSignedIn(userId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(users).set({ lastSignedIn: /* @__PURE__ */ new Date() }).where(eq(users.id, userId));
}
async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select({
    id: users.id,
    username: users.username,
    name: users.name,
    email: users.email,
    role: users.role,
    createdAt: users.createdAt,
    lastSignedIn: users.lastSignedIn
  }).from(users).orderBy(desc(users.createdAt));
}
async function updateUserPassword(userId, hashedPassword) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(users).set({ password: hashedPassword }).where(eq(users.id, userId));
}
async function updateUser(userId, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const updateData = {};
  if (data.name !== void 0) updateData.name = data.name;
  if (data.email !== void 0) updateData.email = data.email;
  if (data.role !== void 0) updateData.role = data.role;
  if (Object.keys(updateData).length === 0) {
    return;
  }
  await db.update(users).set(updateData).where(eq(users.id, userId));
}
async function deleteUser(userId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(users).where(eq(users.id, userId));
}
async function generateReceiptNumber() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const counter = await db.select().from(receiptCounter).where(eq(receiptCounter.year, currentYear)).limit(1);
  let nextNumber = 1;
  if (counter.length > 0) {
    nextNumber = (counter[0]?.lastNumber ?? 0) + 1;
    await db.update(receiptCounter).set({ lastNumber: nextNumber }).where(eq(receiptCounter.id, counter[0].id));
  } else {
    await db.insert(receiptCounter).values({
      lastNumber: nextNumber,
      year: currentYear
    });
  }
  return `${currentYear}-${String(nextNumber).padStart(5, "0")}`;
}
async function createAdvertisement(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(advertisements).values(data);
  return result;
}
async function getAdvertisementById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(advertisements).where(eq(advertisements.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getUserAdvertisements(userId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(advertisements).where(eq(advertisements.userId, userId)).orderBy(desc(advertisements.createdAt));
}
async function addPrintDate(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(printDates).values(data);
}
async function getPrintDates(advertisementId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(printDates).where(eq(printDates.advertisementId, advertisementId)).orderBy(printDates.printDate);
}
async function createReceipt(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(receipts).values(data);
}
async function getReceiptByAdvertisementId(advertisementId) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(receipts).where(eq(receipts.advertisementId, advertisementId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function createReport(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(reports).values(data);
}
async function getUserReports(userId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(reports).where(eq(reports.userId, userId)).orderBy(desc(reports.createdAt));
}
async function getReportsByDateRange(userId, startDate, endDate) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(reports).where(and(
    eq(reports.userId, userId),
    gte(reports.reportDate, startDate),
    lte(reports.reportDate, endDate)
  )).orderBy(desc(reports.reportDate));
}
var _db, _dbType;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    _db = null;
    _dbType = null;
  }
});

// server/_core/auth.ts
var auth_exports = {};
__export(auth_exports, {
  authenticateRequest: () => authenticateRequest,
  createSessionToken: () => createSessionToken,
  hashPassword: () => hashPassword,
  loginUser: () => loginUser,
  verifyPassword: () => verifyPassword,
  verifySessionToken: () => verifySessionToken
});
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}
async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}
async function createSessionToken(userId, username) {
  const secret = new TextEncoder().encode(ENV.cookieSecret);
  const token = await new SignJWT({ userId, username }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(Math.floor(Date.now() / 1e3) + ONE_YEAR_MS / 1e3).sign(secret);
  return token;
}
async function verifySessionToken(token) {
  try {
    const secret = new TextEncoder().encode(ENV.cookieSecret);
    const { jwtVerify } = await import("jose");
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload.userId === "number" && typeof payload.username === "string") {
      return {
        userId: payload.userId,
        username: payload.username
      };
    }
    return null;
  } catch (error) {
    return null;
  }
}
async function authenticateRequest(req) {
  const cookie = req.cookies[COOKIE_NAME];
  if (!cookie) {
    return null;
  }
  const session = await verifySessionToken(cookie);
  if (!session) {
    return null;
  }
  const user = await getUserById2(session.userId);
  if (!user) {
    return null;
  }
  return user;
}
async function loginUser(username, password, res) {
  const user = await getUserByUsername2(username);
  if (!user) {
    return { success: false, error: "\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u06CC\u0627 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A" };
  }
  const isValid = await verifyPassword(password, user.password);
  if (!isValid) {
    return { success: false, error: "\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u06CC\u0627 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A" };
  }
  await updateUserLastSignedIn(user.id);
  const token = await createSessionToken(user.id, user.username);
  const cookieOptions = getSessionCookieOptions(res.req);
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: ONE_YEAR_MS });
  const { password: _, ...userWithoutPassword } = user;
  return { success: true, user: userWithoutPassword };
}
var init_auth = __esm({
  "server/_core/auth.ts"() {
    "use strict";
    init_const();
    init_db();
    init_cookies();
    init_env();
  }
});

// server/_core/index.ts
import "dotenv/config";
import express2 from "express";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// server/routers.ts
init_const();
init_cookies();

// server/_core/systemRouter.ts
import { z } from "zod";

// server/_core/notification.ts
init_env();
import { TRPCError } from "@trpc/server";
var TITLE_MAX_LENGTH = 1200;
var CONTENT_MAX_LENGTH = 2e4;
var trimValue = (value) => value.trim();
var isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
var buildEndpointUrl = (baseUrl) => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};
var validatePayload = (input) => {
  if (!isNonEmptyString(input.title)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required."
    });
  }
  if (!isNonEmptyString(input.content)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required."
    });
  }
  const title = trimValue(input.title);
  const content = trimValue(input.content);
  if (title.length > TITLE_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`
    });
  }
  if (content.length > CONTENT_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`
    });
  }
  return { title, content };
};
async function notifyOwner(payload) {
  const { title, content } = validatePayload(payload);
  if (!ENV.forgeApiUrl) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured."
    });
  }
  if (!ENV.forgeApiKey) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service API key is not configured."
    });
  }
  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1"
      },
      body: JSON.stringify({ title, content })
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${detail ? `: ${detail}` : ""}`
      );
      return false;
    }
    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}

// server/_core/trpc.ts
init_const();
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
});
var router = t.router;
var publicProcedure = t.procedure;
var requireUser = t.middleware(async (opts) => {
  const { ctx, next } = opts;
  if (!ctx.user) {
    throw new TRPCError2({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user
    }
  });
});
var protectedProcedure = t.procedure.use(requireUser);
var adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || ctx.user.role !== "admin") {
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({
      ctx: {
        ...ctx,
        user: ctx.user
      }
    });
  })
);

// server/_core/systemRouter.ts
var systemRouter = router({
  health: publicProcedure.input(
    z.object({
      timestamp: z.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: true
  })),
  notifyOwner: adminProcedure.input(
    z.object({
      title: z.string().min(1, "title is required"),
      content: z.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => {
    const delivered = await notifyOwner(input);
    return {
      success: delivered
    };
  })
});

// server/routers.ts
init_db();
init_auth();
import { z as z2 } from "zod";
var appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    login: publicProcedure.input(z2.object({
      username: z2.string().min(1, "\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      password: z2.string().min(1, "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A")
    })).mutation(async ({ ctx, input }) => {
      try {
        const { loginUser: loginUser2 } = await Promise.resolve().then(() => (init_auth(), auth_exports));
        const result = await loginUser2(input.username, input.password, ctx.res);
        if (!result.success) {
          throw new Error(result.error || "\u062E\u0637\u0627 \u062F\u0631 \u0648\u0631\u0648\u062F");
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
        success: true
      };
    })
  }),
  advertisements: router({
    create: protectedProcedure.input(z2.object({
      issueDate: z2.string(),
      advertiserName: z2.string(),
      amountInWords: z2.string(),
      amountInNumbers: z2.number(),
      numberOfTimes: z2.number(),
      subject: z2.string(),
      orderNumber: z2.string().optional(),
      signatureLocation: z2.string().optional(),
      paymentMethod: z2.enum(["\u0646\u0642\u062F\u06CC", "\u0686\u06A9", "\u0631\u0633\u06CC\u062F"]),
      printDates: z2.array(z2.string())
    })).mutation(async ({ ctx, input }) => {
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
        userId: ctx.user.id
      });
      const ads = await getUserAdvertisements(ctx.user.id);
      const insertedAd = ads.length > 0 ? ads[0] : null;
      if (insertedAd) {
        for (const date of input.printDates) {
          await addPrintDate({
            advertisementId: insertedAd.id,
            printDate: date
          });
        }
      }
      return insertedAd;
    }),
    list: protectedProcedure.query(async ({ ctx }) => {
      return await getUserAdvertisements(ctx.user.id);
    }),
    getById: protectedProcedure.input(z2.object({ id: z2.number() })).query(async ({ input }) => {
      return await getAdvertisementById(input.id);
    })
  }),
  printDates: router({
    getByAdvertisement: protectedProcedure.input(z2.object({ advertisementId: z2.number() })).query(async ({ input }) => {
      return await getPrintDates(input.advertisementId);
    })
  }),
  receipts: router({
    getByAdvertisement: protectedProcedure.input(z2.object({ advertisementId: z2.number() })).query(async ({ input }) => {
      return await getReceiptByAdvertisementId(input.advertisementId);
    }),
    create: protectedProcedure.input(z2.object({
      advertisementId: z2.number(),
      receiptContent: z2.string(),
      pdfUrl: z2.string().optional()
    })).mutation(async ({ input }) => {
      return await createReceipt({
        advertisementId: input.advertisementId,
        receiptContent: input.receiptContent,
        pdfUrl: input.pdfUrl
      });
    })
  }),
  reports: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await getUserReports(ctx.user.id);
    }),
    create: protectedProcedure.input(z2.object({
      reportType: z2.enum(["daily", "monthly", "yearly"]),
      reportDate: z2.string(),
      totalAmount: z2.number(),
      advertisementCount: z2.number(),
      reportContent: z2.string(),
      pdfUrl: z2.string().optional()
    })).mutation(async ({ ctx, input }) => {
      return await createReport({
        reportType: input.reportType,
        reportDate: input.reportDate,
        totalAmount: input.totalAmount,
        advertisementCount: input.advertisementCount,
        reportContent: input.reportContent,
        pdfUrl: input.pdfUrl,
        userId: ctx.user.id
      });
    }),
    getByDateRange: protectedProcedure.input(z2.object({
      startDate: z2.string(),
      endDate: z2.string()
    })).query(async ({ ctx, input }) => {
      return await getReportsByDateRange(ctx.user.id, input.startDate, input.endDate);
    })
  }),
  // مدیریت کاربران (فقط برای admin)
  users: router({
    list: adminProcedure.query(async () => {
      return await getAllUsers();
    }),
    create: adminProcedure.input(z2.object({
      username: z2.string().min(1, "\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      password: z2.string().min(6, "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"),
      name: z2.string().optional(),
      email: z2.string().email("\u0627\u06CC\u0645\u06CC\u0644 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A").optional(),
      role: z2.enum(["user", "admin"]).default("user")
    })).mutation(async ({ input }) => {
      const existingUser = await getUserByUsername(input.username);
      if (existingUser) {
        throw new Error("\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0627\u0632 \u0642\u0628\u0644 \u0648\u062C\u0648\u062F \u062F\u0627\u0631\u062F");
      }
      const hashedPassword = await hashPassword(input.password);
      await createUser({
        username: input.username,
        password: hashedPassword,
        name: input.name || null,
        email: input.email || null,
        role: input.role
      });
      return { success: true };
    }),
    updatePassword: adminProcedure.input(z2.object({
      userId: z2.number(),
      newPassword: z2.string().min(6, "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F")
    })).mutation(async ({ input }) => {
      const hashedPassword = await hashPassword(input.newPassword);
      await updateUserPassword(input.userId, hashedPassword);
      return { success: true };
    }),
    update: adminProcedure.input(z2.object({
      userId: z2.number(),
      name: z2.string().optional(),
      email: z2.string().email("\u0627\u06CC\u0645\u06CC\u0644 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A").optional(),
      role: z2.enum(["user", "admin"]).optional()
    })).mutation(async ({ input }) => {
      const { userId, ...data } = input;
      await updateUser(userId, data);
      return { success: true };
    }),
    delete: adminProcedure.input(z2.object({ userId: z2.number() })).mutation(async ({ input, ctx }) => {
      if (input.userId === ctx.user.id) {
        throw new Error("\u0646\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062E\u0648\u062F \u0631\u0627 \u062D\u0630\u0641 \u06A9\u0646\u06CC\u062F");
      }
      await deleteUser(input.userId);
      return { success: true };
    }),
    // تغییر رمز عبور خود کاربر
    changeMyPassword: protectedProcedure.input(z2.object({
      currentPassword: z2.string().min(1, "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0641\u0639\u0644\u06CC \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      newPassword: z2.string().min(6, "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u062C\u062F\u06CC\u062F \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F")
    })).mutation(async ({ ctx, input }) => {
      const user = await getUserById(ctx.user.id);
      if (!user) {
        throw new Error("\u06A9\u0627\u0631\u0628\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F");
      }
      const { verifyPassword: verifyPassword2 } = await Promise.resolve().then(() => (init_auth(), auth_exports));
      const isValid = await verifyPassword2(input.currentPassword, user.password);
      if (!isValid) {
        throw new Error("\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0641\u0639\u0644\u06CC \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A");
      }
      const hashedPassword = await hashPassword(input.newPassword);
      await updateUserPassword(ctx.user.id, hashedPassword);
      return { success: true };
    })
  })
});

// server/_core/context.ts
init_auth();
async function createContext(opts) {
  const user = await authenticateRequest(opts.req);
  return {
    req: opts.req,
    res: opts.res,
    user
  };
}

// server/_core/vite.ts
import express from "express";
import fs from "fs";
import { nanoid } from "nanoid";
import path2 from "path";
import { createServer as createViteServer } from "vite";

// vite.config.ts
import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
var plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime()];
var vite_config_default = defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1"
    ],
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/_core/vite.ts
async function setupVite(app, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    server: serverOptions,
    appType: "custom"
  });
  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app) {
  let distPath;
  if (typeof __dirname !== "undefined") {
    distPath = path2.resolve(__dirname, "public");
  } else {
    distPath = path2.resolve(process.cwd(), "public");
  }
  if (!fs.existsSync(distPath)) {
    const altPath = path2.resolve(process.cwd(), "public");
    if (fs.existsSync(altPath)) {
      distPath = altPath;
    } else {
      console.error(
        `Could not find the build directory. Tried: ${distPath} and ${altPath}`
      );
      console.error(`Current working directory: ${process.cwd()}`);
      console.error(`__dirname: ${typeof __dirname !== "undefined" ? __dirname : "undefined"}`);
      return;
    }
  }
  console.log(`[Static] Serving files from: ${distPath}`);
  app.use(express.static(distPath, {
    // فقط فایل‌های موجود را serve کن، نه همه چیز
    fallthrough: true
  }));
  app.use((req, res, next) => {
    if (req.path.startsWith("/api")) {
      return next();
    }
    res.sendFile(path2.resolve(distPath, "index.html"), (err) => {
      if (err) {
        next(err);
      }
    });
  });
}

// server/_core/index.ts
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}
async function findAvailablePort(startPort = 3e3) {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}
async function startServer() {
  const app = express2();
  const server = createServer(app);
  app.use(cookieParser());
  app.use(express2.json({ limit: "50mb" }));
  app.use(express2.urlencoded({ limit: "50mb", extended: true }));
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
      onError: ({ error, path: path3 }) => {
        console.error(`[tRPC Error] ${path3}:`, error);
      }
    })
  );
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
startServer().catch(console.error);
