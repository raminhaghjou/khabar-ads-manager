# راهنمای استفاده از فایل‌های دیتابیس

این پوشه شامل فایل‌های SQL برای ساخت و راه‌اندازی دیتابیس است.

## فایل‌ها

### `schema.sql`
فایل کامل برای ایجاد تمام جداول + کاربر admin پیش‌فرض.

**استفاده:**
```bash
# روش 1: از طریق خط فرمان MySQL
mysql -u username -p database_name < database/schema.sql

# روش 2: از طریق phpMyAdmin یا MySQL Workbench
# محتوای فایل را کپی کرده و در SQL Editor اجرا کنید
```

**نکته:** این فایل شامل کاربر admin با رمز عبور `admin123` است.

### `schema_only.sql`
فایل برای ایجاد فقط ساختار جداول (بدون داده اولیه).

**استفاده:**
```bash
mysql -u username -p database_name < database/schema_only.sql
```

**نکته:** پس از اجرای این فایل، باید کاربر admin را به صورت دستی ایجاد کنید.

### `create_admin.sql`
اسکریپت برای ایجاد یا به‌روزرسانی کاربر admin.

**نکته:** این فایل شامل hash رمز عبور است. برای امنیت بیشتر، بهتر است از اسکریپت Node.js استفاده کنید.

## مراحل نصب

### 1. ایجاد دیتابیس
```sql
CREATE DATABASE IF NOT EXISTS `khabar_ads_manager` 
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. اجرای Schema
```bash
mysql -u root -p khabar_ads_manager < database/schema.sql
```

### 3. ایجاد کاربر Admin

**روش 1: استفاده از اسکریپت Node.js (توصیه می‌شود)**
```bash
npm run create-admin
```

**روش 2: استفاده از فایل SQL**
```bash
mysql -u root -p khabar_ads_manager < database/create_admin.sql
```

**روش 3: دستی**
```sql
-- ابتدا hash رمز عبور را تولید کنید (از Node.js):
-- const bcrypt = require('bcryptjs');
-- bcrypt.hash('admin123', 10).then(console.log);

-- سپس:
INSERT INTO `users` (`username`, `password`, `name`, `email`, `role`) 
VALUES (
  'admin',
  '$2a$10$YOUR_HASH_HERE',
  'مدیر سیستم',
  'admin@example.com',
  'admin'
);
```

## تولید Hash رمز عبور

برای تولید hash رمز عبور جدید:

```javascript
// در Node.js
const bcrypt = require('bcryptjs');
bcrypt.hash('your-password', 10).then(console.log);
```

یا از اسکریپت موجود استفاده کنید:
```bash
npm run create-admin
```

## تغییر رمز عبور Admin

### روش 1: از طریق اسکریپت
```bash
ADMIN_PASSWORD=new-password npm run create-admin
```

### روش 2: دستی در MySQL
```sql
-- 1. Hash جدید را تولید کنید (از Node.js)
-- 2. سپس:
UPDATE `users` 
SET `password` = 'hash-جدید' 
WHERE `username` = 'admin';
```

## ساختار جداول

- **users**: کاربران سیستم
- **advertisements**: آگهی‌های ثبت شده
- **printDates**: تاریخ‌های چاپ
- **receipts**: قبض‌های حق‌الدرج
- **reports**: گزارش‌های حسابداری
- **receiptCounter**: شمارنده برای تولید شماره قبض

## نکات امنیتی

1. ⚠️ حتماً رمز عبور admin پیش‌فرض را تغییر دهید
2. ⚠️ از رمزهای عبور قوی استفاده کنید
3. ⚠️ دسترسی به دیتابیس را محدود کنید
4. ⚠️ از backup منظم استفاده کنید

## پشتیبان‌گیری (Backup)

```bash
# ایجاد backup
mysqldump -u username -p khabar_ads_manager > backup.sql

# بازگردانی backup
mysql -u username -p khabar_ads_manager < backup.sql
```

## مشکلات رایج

### خطای "Table already exists"
اگر جداول از قبل وجود دارند، می‌توانید:
1. ابتدا جداول را حذف کنید: `DROP TABLE IF EXISTS ...`
2. یا از `CREATE TABLE IF NOT EXISTS` استفاده کنید (که در فایل موجود است)

### خطای "Foreign key constraint fails"
مطمئن شوید که جداول به ترتیب صحیح ایجاد می‌شوند:
1. users
2. advertisements
3. printDates, receipts, reports
4. receiptCounter

### خطای Character Set
مطمئن شوید که دیتابیس با `utf8mb4` ایجاد شده است.

