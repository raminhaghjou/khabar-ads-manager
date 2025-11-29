import { pgTable, serial, varchar, text, timestamp, pgEnum, integer, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/**
 * PostgreSQL Schema for Supabase
 * Core user table backing auth flow.
 */

// Enums
export const roleEnum = pgEnum("role", ["user", "admin"]);
export const paymentMethodEnum = pgEnum("paymentMethod", ["نقدی", "چک", "رسید"]);
export const reportTypeEnum = pgEnum("reportType", ["daily", "monthly", "yearly"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 64 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  role: roleEnum("role").default("user").notNull(),
  createdAt: timestamp("createdAt", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { mode: "date" }).defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn", { mode: "date" }).defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * جدول آگهی‌ها
 */
export const advertisements = pgTable("advertisements", {
  id: serial("id").primaryKey(),
  receiptNumber: varchar("receiptNumber", { length: 20 }).notNull().unique(),
  issueDate: varchar("issueDate", { length: 10 }).notNull(),
  advertiserName: text("advertiserName").notNull(),
  amountInWords: text("amountInWords").notNull(),
  amountInNumbers: integer("amountInNumbers").notNull(),
  numberOfTimes: integer("numberOfTimes").notNull(),
  subject: text("subject").notNull(),
  orderNumber: varchar("orderNumber", { length: 50 }),
  signatureLocation: text("signatureLocation"),
  paymentMethod: paymentMethodEnum("paymentMethod").notNull(),
  userId: integer("userId").notNull(),
  createdAt: timestamp("createdAt", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { mode: "date" }).defaultNow().notNull(),
});

export type Advertisement = typeof advertisements.$inferSelect;
export type InsertAdvertisement = typeof advertisements.$inferInsert;

/**
 * جدول تاریخ‌های چاپ
 */
export const printDates = pgTable("printDates", {
  id: serial("id").primaryKey(),
  advertisementId: integer("advertisementId").notNull(),
  printDate: varchar("printDate", { length: 10 }).notNull(),
  createdAt: timestamp("createdAt", { mode: "date" }).defaultNow().notNull(),
});

export type PrintDate = typeof printDates.$inferSelect;
export type InsertPrintDate = typeof printDates.$inferInsert;

/**
 * جدول قبض‌های حق‌الدرج
 */
export const receipts = pgTable("receipts", {
  id: serial("id").primaryKey(),
  advertisementId: integer("advertisementId").notNull(),
  receiptContent: text("receiptContent").notNull(),
  pdfUrl: varchar("pdfUrl", { length: 500 }),
  createdAt: timestamp("createdAt", { mode: "date" }).defaultNow().notNull(),
});

export type Receipt = typeof receipts.$inferSelect;
export type InsertReceipt = typeof receipts.$inferInsert;

/**
 * جدول گزارش‌های حسابداری
 */
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  reportType: reportTypeEnum("reportType").notNull(),
  reportDate: varchar("reportDate", { length: 10 }).notNull(),
  totalAmount: integer("totalAmount").notNull(),
  advertisementCount: integer("advertisementCount").notNull(),
  reportContent: text("reportContent").notNull(),
  pdfUrl: varchar("pdfUrl", { length: 500 }),
  userId: integer("userId").notNull(),
  createdAt: timestamp("createdAt", { mode: "date" }).defaultNow().notNull(),
});

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;

/**
 * جدول شمارنده برای تولید شماره قبض خودکار
 */
export const receiptCounter = pgTable("receiptCounter", {
  id: serial("id").primaryKey(),
  lastNumber: integer("lastNumber").default(0).notNull(),
  year: integer("year").notNull(),
  createdAt: timestamp("createdAt", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { mode: "date" }).defaultNow().notNull(),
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


