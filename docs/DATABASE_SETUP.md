# 🗄️ راهنمای راه‌اندازی دیتابیس

این پروژه از **Drizzle ORM** استفاده می‌کند و هم از **MySQL** و هم از **PostgreSQL** پشتیبانی می‌کند.

---

## 📌 انتخاب دیتابیس

### MySQL
- **مزایا**: پشتیبانی گسترده در shared hosting، آشنایی بیشتر
- **معایب**: کمتر مدرن، برخی ویژگی‌های کمتر

### PostgreSQL (Supabase)
- **مزایا**: مدرن، ویژگی‌های پیشرفته، رایگان روی Supabase
- **معایب**: کمتر در shared hosting

---

## ⚙️ راه‌اندازی MySQL

### 1. نصب MySQL (محلی)

#### Windows:
[دانلود MySQL Installer](https://dev.mysql.com/downloads/installer/)

#### macOS:
```bash
brew install mysql
brew services start mysql
```

#### Linux:
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
```

### 2. ایجاد دیتابیس

```bash
# ورود به MySQL
mysql -u root -p

# ایجاد database
CREATE DATABASE khabar_ads_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# ایجاد کاربر
CREATE USER 'khabar_user'@'localhost' IDENTIFIED BY 'your_secure_password';

# دادن دسترسی
GRANT ALL PRIVILEGES ON khabar_ads_manager.* TO 'khabar_user'@'localhost';
FLUSH PRIVILEGES;

# خروج
EXIT;
```

### 3. تنظیم `.env`

```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://khabar_user:your_secure_password@localhost:3306/khabar_ads_manager
JWT_SECRET=your-random-secret-32-chars-minimum
```

### 4. اجرای Migrations

```bash
# تولید migrations
npm run db:generate

# اجرای migrations
npm run db:migrate
```

### 5. ایجاد کاربر Admin

```bash
npm run create-admin
```

---

## ⚙️ راه‌اندازی PostgreSQL (محلی)

### 1. نصب PostgreSQL

#### Windows:
[دانلود PostgreSQL](https://www.postgresql.org/download/windows/)

#### macOS:
```bash
brew install postgresql@15
brew services start postgresql@15
```

#### Linux:
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. ایجاد دیتابیس

```bash
# ورود به PostgreSQL
sudo -u postgres psql

# ایجاد database
CREATE DATABASE khabar_ads_manager;

# ایجاد کاربر
CREATE USER khabar_user WITH PASSWORD 'your_secure_password';

# دادن دسترسی
GRANT ALL PRIVILEGES ON DATABASE khabar_ads_manager TO khabar_user;

# خروج
\q
```

### 3. تنظیم `.env`

```env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://khabar_user:your_secure_password@localhost:5432/khabar_ads_manager
JWT_SECRET=your-random-secret-32-chars-minimum
```

### 4. اجرای Migrations

```bash
# تولید migrations برای PostgreSQL
DATABASE_TYPE=postgres npm run db:generate

# اجرای migrations
npm run db:migrate
```

### 5. ایجاد کاربر Admin

```bash
npm run create-admin
```

---

## ☁️ راه‌اندازی Supabase (PostgreSQL Cloud)

### 1. ساخت پروژه

1. به [supabase.com](https://supabase.com) بروید
2. ثبت‌نام یا ورود کنید
3. پروژه جدید بسازید
4. نام: `khabar-ads-manager`
5. رمز عبور دیتابیس را یادداشت کنید

### 2. دریافت Connection String

1. Settings → Database
2. Connection String → URI را کپی کنید:

```
postgresql://postgres:[YOUR-PASSWORD]@db.abcdefg.supabase.co:5432/postgres
```

### 3. تنظیم `.env`

```env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.abcdefg.supabase.co:5432/postgres
JWT_SECRET=your-random-secret-32-chars-minimum
```

### 4. نصب Dependencies

```bash
npm install pg postgres
```

### 5. اجرای Migrations

```bash
DATABASE_TYPE=postgres npm run db:generate
npm run db:migrate
```

### 6. ایجاد کاربر Admin

```bash
npm run create-admin
```

✅ **تمام!** دیتابیس Supabase شما آماده است.

---

## 🔄 تغییر دیتابیس

اگر می‌خواهید از MySQL به PostgreSQL (یا بالعکس) تغییر دهید:

### از MySQL به PostgreSQL

```bash
# 1. Export داده‌ها از MySQL (اختیاری)
mysqldump -u khabar_user -p khabar_ads_manager > mysql_backup.sql

# 2. تغییر .env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://...

# 3. نصب dependencies
npm install pg postgres

# 4. اجرای migrations
DATABASE_TYPE=postgres npm run db:generate
npm run db:migrate

# 5. ایجاد admin
npm run create-admin
```

### از PostgreSQL به MySQL

```bash
# 1. Export داده‌ها از PostgreSQL (اختیاری)
pg_dump "postgresql://..." > postgres_backup.sql

# 2. تغییر .env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://...

# 3. اجرای migrations
DATABASE_TYPE=mysql npm run db:generate
npm run db:migrate

# 4. ایجاد admin
npm run create-admin
```

---

## 🛠️ دستورات مفید

### مشاهده جداول (MySQL)

```bash
mysql -u khabar_user -p khabar_ads_manager

SHOW TABLES;
DESCRIBE users;
SELECT * FROM users;
```

### مشاهده جداول (PostgreSQL)

```bash
psql "postgresql://..."

\dt
\d users
SELECT * FROM users;
```

### Drizzle Studio (GUI برای هر دو)

```bash
npm run db:studio
```

سپس به `http://localhost:4983` بروید.

---

## 🐛 Troubleshooting

### MySQL: Access denied

```bash
# Reset password
sudo mysql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
FLUSH PRIVILEGES;
```

### PostgreSQL: Connection refused

```bash
# بررسی وضعیت
sudo systemctl status postgresql

# راه‌اندازی
sudo systemctl start postgresql
```

### خطای Migration

```bash
# پاک کردن migrations
rm -rf drizzle/migrations/*

# تولید دوباره
npm run db:generate
npm run db:migrate
```

### Supabase: Network error

- IP خود را به allowlist اضافه کنید
- Settings → Database → Connection Pooling

---

## 📚 منابع

- [Drizzle ORM](https://orm.drizzle.team)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Supabase Documentation](https://supabase.com/docs)

---

✅ **حالا می‌توانید با هر دیتابیسی که می‌خواهید کار کنید!**


