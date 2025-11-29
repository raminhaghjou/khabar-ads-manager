import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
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
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * جدول آگهی‌ها
 */
export const advertisements = mysqlTable("advertisements", {
  id: int("id").autoincrement().primaryKey(),
  receiptNumber: varchar("receiptNumber", { length: 20 }).notNull().unique(), // شماره قبض (قرمز رنگ)
  issueDate: varchar("issueDate", { length: 10 }).notNull(), // تاریخ صدور فاکتور (YYYY-MM-DD)
  advertiserName: text("advertiserName").notNull(), // نام صاحب اگهی
  amountInWords: text("amountInWords").notNull(), // مبلغ به حروف
  amountInNumbers: int("amountInNumbers").notNull(), // مبلغ به عدد (ریال)
  numberOfTimes: int("numberOfTimes").notNull(), // تعداد نوبت
  subject: text("subject").notNull(), // موضوع اگهی
  orderNumber: varchar("orderNumber", { length: 50 }), // شماره دستور
  signatureLocation: text("signatureLocation"), // جای امضا
  paymentMethod: mysqlEnum("paymentMethod", ["نقدی", "چک", "رسید"]).notNull(), // نحوه وصول
  userId: int("userId").notNull(), // کاربر ایجادکننده
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Advertisement = typeof advertisements.$inferSelect;
export type InsertAdvertisement = typeof advertisements.$inferInsert;

/**
 * جدول تاریخ‌های چاپ
 */
export const printDates = mysqlTable("printDates", {
  id: int("id").autoincrement().primaryKey(),
  advertisementId: int("advertisementId").notNull(), // ارجاع به آگهی
  printDate: varchar("printDate", { length: 10 }).notNull(), // تاریخ چاپ (YYYY-MM-DD)
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PrintDate = typeof printDates.$inferSelect;
export type InsertPrintDate = typeof printDates.$inferInsert;

/**
 * جدول قبض‌های حق‌الدرج
 */
export const receipts = mysqlTable("receipts", {
  id: int("id").autoincrement().primaryKey(),
  advertisementId: int("advertisementId").notNull(), // ارجاع به آگهی
  receiptContent: text("receiptContent").notNull(), // محتوای قبض (HTML)
  pdfUrl: varchar("pdfUrl", { length: 500 }), // URL فایل PDF
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Receipt = typeof receipts.$inferSelect;
export type InsertReceipt = typeof receipts.$inferInsert;

/**
 * جدول گزارش‌های حسابداری
 */
export const reports = mysqlTable("reports", {
  id: int("id").autoincrement().primaryKey(),
  reportType: mysqlEnum("reportType", ["daily", "monthly", "yearly"]).notNull(), // نوع گزارش
  reportDate: varchar("reportDate", { length: 10 }).notNull(), // تاریخ گزارش
  totalAmount: int("totalAmount").notNull(), // مجموع مبلغ (ریال)
  advertisementCount: int("advertisementCount").notNull(), // تعداد آگهی‌ها
  reportContent: text("reportContent").notNull(), // محتوای گزارش (HTML)
  pdfUrl: varchar("pdfUrl", { length: 500 }), // URL فایل PDF
  userId: int("userId").notNull(), // کاربر ایجادکننده
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;

/**
 * جدول شمارنده برای تولید شماره قبض خودکار
 */
export const receiptCounter = mysqlTable("receiptCounter", {
  id: int("id").autoincrement().primaryKey(),
  lastNumber: int("lastNumber").default(0).notNull(), // آخرین شماره قبض
  year: int("year").notNull(), // سال
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ReceiptCounter = typeof receiptCounter.$inferSelect;
export type InsertReceiptCounter = typeof receiptCounter.$inferInsert;

/**
 * روابط (Relations)
 */
export const usersRelations = relations(users, ({ many }) => ({
  advertisements: many(advertisements),
  reports: many(reports),
}));

export const advertisementsRelations = relations(advertisements, ({ one, many }) => ({
  user: one(users, {
    fields: [advertisements.userId],
    references: [users.id],
  }),
  printDates: many(printDates),
  receipts: many(receipts),
}));

export const printDatesRelations = relations(printDates, ({ one }) => ({
  advertisement: one(advertisements, {
    fields: [printDates.advertisementId],
    references: [advertisements.id],
  }),
}));

export const receiptsRelations = relations(receipts, ({ one }) => ({
  advertisement: one(advertisements, {
    fields: [receipts.advertisementId],
    references: [advertisements.id],
  }),
}));

export const reportsRelations = relations(reports, ({ one }) => ({
  user: one(users, {
    fields: [reports.userId],
    references: [users.id],
  }),
}));
