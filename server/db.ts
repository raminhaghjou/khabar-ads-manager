import { eq, and, gte, lte, desc } from "drizzle-orm";
import { drizzle as drizzleMysql } from "drizzle-orm/mysql2";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import postgres from "postgres";

// Import from default schema (supports both MySQL and PostgreSQL through drizzle/schema.ts)
import { 
  InsertUser, 
  users, 
  advertisements, 
  printDates, 
  receipts, 
  reports, 
  receiptCounter, 
  InsertAdvertisement, 
  InsertPrintDate, 
  InsertReceipt, 
  InsertReport 
} from "../drizzle/schema";

let _db: any = null;
let _dbType: string | null = null;

// تشخیص نوع دیتابیس از DATABASE_URL یا DATABASE_TYPE
function detectDatabaseType(): "mysql" | "postgres" {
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

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _dbType = detectDatabaseType();
      
      if (_dbType === "postgres") {
        // PostgreSQL (Supabase)
        const client = postgres(process.env.DATABASE_URL);
        _db = drizzlePostgres(client);
        console.log("[Database] Connected to PostgreSQL");
      } else {
        // MySQL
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

export function getDatabaseType() {
  return _dbType || detectDatabaseType();
}


export async function getUserByUsername(username: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.username, username)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createUser(user: InsertUser) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(users).values(user);
  return result;
}

export async function updateUserLastSignedIn(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(users)
    .set({ lastSignedIn: new Date() })
    .where(eq(users.id, userId));
}

/**
 * دریافت تمام کاربران
 */
export async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: users.id,
      username: users.username,
      name: users.name,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt,
      lastSignedIn: users.lastSignedIn,
    })
    .from(users)
    .orderBy(desc(users.createdAt));
}

/**
 * به‌روزرسانی رمز عبور کاربر
 */
export async function updateUserPassword(userId: number, hashedPassword: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(users)
    .set({ password: hashedPassword })
    .where(eq(users.id, userId));
}

/**
 * به‌روزرسانی اطلاعات کاربر
 */
export async function updateUser(userId: number, data: { name?: string; email?: string; role?: "user" | "admin" }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: Record<string, unknown> = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.email !== undefined) updateData.email = data.email;
  if (data.role !== undefined) updateData.role = data.role;

  if (Object.keys(updateData).length === 0) {
    return;
  }

  await db
    .update(users)
    .set(updateData)
    .where(eq(users.id, userId));
}

/**
 * حذف کاربر
 */
export async function deleteUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(users).where(eq(users.id, userId));
}

/**
 * تولید شماره قبض خودکار و افزایشی
 */
export async function generateReceiptNumber(): Promise<string> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const currentYear = new Date().getFullYear();
  const counter = await db
    .select()
    .from(receiptCounter)
    .where(eq(receiptCounter.year, currentYear))
    .limit(1);

  let nextNumber = 1;
  if (counter.length > 0) {
    nextNumber = (counter[0]?.lastNumber ?? 0) + 1;
    await db
      .update(receiptCounter)
      .set({ lastNumber: nextNumber })
      .where(eq(receiptCounter.id, counter[0]!.id));
  } else {
    await db.insert(receiptCounter).values({
      lastNumber: nextNumber,
      year: currentYear,
    });
  }

  return `${currentYear}-${String(nextNumber).padStart(5, "0")}`;
}

/**
 * ایجاد آگهی جدید
 */
export async function createAdvertisement(data: InsertAdvertisement) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(advertisements).values(data);
  return result;
}

/**
 * دریافت آگهی با شناسه
 */
export async function getAdvertisementById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(advertisements)
    .where(eq(advertisements.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * دریافت تمام آگهی‌های کاربر
 */
export async function getUserAdvertisements(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(advertisements)
    .where(eq(advertisements.userId, userId))
    .orderBy(desc(advertisements.createdAt));
}

/**
 * اضافه کردن تاریخ چاپ
 */
export async function addPrintDate(data: InsertPrintDate) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(printDates).values(data);
}

/**
 * دریافت تاریخ‌های چاپ یک آگهی
 */
export async function getPrintDates(advertisementId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(printDates)
    .where(eq(printDates.advertisementId, advertisementId))
    .orderBy(printDates.printDate);
}

/**
 * ایجاد قبض
 */
export async function createReceipt(data: InsertReceipt) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(receipts).values(data);
}

/**
 * دریافت قبض یک آگهی
 */
export async function getReceiptByAdvertisementId(advertisementId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(receipts)
    .where(eq(receipts.advertisementId, advertisementId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * ایجاد گزارش
 */
export async function createReport(data: InsertReport) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(reports).values(data);
}

/**
 * دریافت گزارش‌های کاربر
 */
export async function getUserReports(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(reports)
    .where(eq(reports.userId, userId))
    .orderBy(desc(reports.createdAt));
}

/**
 * دریافت گزارش براساس تاریخ
 */
export async function getReportsByDateRange(userId: number, startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(reports)
    .where(and(
      eq(reports.userId, userId),
      gte(reports.reportDate, startDate),
      lte(reports.reportDate, endDate)
    ))
    .orderBy(desc(reports.reportDate));
}
