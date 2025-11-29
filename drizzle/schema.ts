/**
 * Default Schema - MySQL
 * 
 * این فایل schema پیش‌فرض MySQL را export می‌کند.
 * برای استفاده از PostgreSQL:
 * 1. در drizzle.config.ts، schema به schema-postgres.ts تغییر می‌یابد
 * 2. در server/db.ts، connection به PostgreSQL تغییر می‌یابد
 * 3. Schema tables از همان نام‌ها استفاده می‌کنند و با هر دو دیتابیس سازگار هستند
 */

export * from "./schema-mysql";

