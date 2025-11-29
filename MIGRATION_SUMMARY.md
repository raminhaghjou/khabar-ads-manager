# ✅ خلاصه تغییرات: پشتیبانی از MySQL و PostgreSQL

## 🎯 انجام شده

پروژه **مدیر آگهی‌های روزنامه خبر** حالا از هر دو دیتابیس **MySQL** و **PostgreSQL** پشتیبانی می‌کند و آماده دیپلوی روی **Supabase** است.

---

## ✨ ویژگی‌های جدید

### 🗄️ پشتیبانی چند دیتابیس
- ✅ **MySQL** - برای shared hosting و استفاده سنتی
- ✅ **PostgreSQL** - برای Supabase و cloud platforms
- ✅ **تشخیص خودکار** - از روی `DATABASE_URL` یا `DATABASE_TYPE`
- ✅ **Migration tools** - برای هر دو دیتابیس

---

## 📦 فایل‌های جدید

```
📁 پروژه/
├── 📄 drizzle/
│   ├── schema-mysql.ts          ✨ Schema برای MySQL
│   ├── schema-postgres.ts       ✨ Schema برای PostgreSQL
│   └── schema.ts                 ♻️  Export schema پیش‌فرض
│
├── 📄 scripts/
│   ├── generate-migrations.ts   ✨ تولید migrations
│   ├── migrate.ts               ✨ اجرای migrations
│   └── test-db-connection.ts    ✨ تست اتصال
│
├── 📄 docs/
│   ├── DATABASE_SETUP.md        ✨ راهنمای کامل دیتابیس
│   ├── SUPABASE_DEPLOYMENT.md   ✨ راهنمای دیپلوی Supabase
│   └── MULTI_DATABASE_NOTES.md  ✨ نکات فنی
│
├── 📄 supabase/
│   ├── .gitignore               ✨ Gitignore برای Supabase
│   └── config.toml              ✨ تنظیمات Supabase
│
└── 📄 root/
    ├── README.md                ♻️  به‌روزرسانی شده
    ├── QUICKSTART.md            ✨ راهنمای شروع سریع
    ├── CHANGELOG_MULTI_DATABASE.md ✨ تغییرات کامل
    └── MIGRATION_SUMMARY.md     📋 این فایل
```

---

## 🔧 تغییرات اصلی

### 1. `package.json`
```json
{
  "dependencies": {
    "pg": "^8.13.1",           // ✨ PostgreSQL driver
    "postgres": "^3.4.5"       // ✨ Postgres.js client
  },
  "scripts": {
    "db:generate": "...",      // ✨ تولید migrations
    "db:migrate": "...",       // ✨ اجرای migrations
    "db:studio": "...",        // ✨ Drizzle Studio
    "test:db": "..."           // ✨ تست اتصال
  }
}
```

### 2. `server/db.ts`
```typescript
// قبل: فقط MySQL
import { drizzle } from "drizzle-orm/mysql2";

// بعد: MySQL + PostgreSQL
import { drizzle as drizzleMysql } from "drizzle-orm/mysql2";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";

export async function getDb() {
  const dbType = detectDatabaseType(); // ✨ تشخیص خودکار
  
  if (dbType === "postgres") {
    return drizzlePostgres(client);  // PostgreSQL
  } else {
    return drizzleMysql(url);        // MySQL
  }
}
```

### 3. `drizzle.config.ts`
```typescript
// قبل: فقط MySQL
dialect: "mysql"

// بعد: Dynamic
const isPostgres = /* تشخیص */;
dialect: isPostgres ? "postgresql" : "mysql"
schema: isPostgres ? "./schema-postgres.ts" : "./schema-mysql.ts"
```

### 4. `.env.example`
```env
# ✨ جدید
DATABASE_TYPE=mysql  # یا postgres

# MySQL
DATABASE_URL=mysql://user:pass@localhost:3306/db

# PostgreSQL / Supabase  
DATABASE_URL=postgresql://user:pass@host:5432/db
```

---

## 🚀 نحوه استفاده

### با MySQL

```bash
# 1. تنظیم .env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://user:pass@localhost:3306/khabar_ads_manager

# 2. نصب
npm install

# 3. Setup
npm run db:push
npm run create-admin

# 4. اجرا
npm run dev
```

### با PostgreSQL (محلی)

```bash
# 1. تنظیم .env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://user:pass@localhost:5432/khabar_ads_manager

# 2. نصب
npm install --legacy-peer-deps

# 3. Setup
npm run db:push
npm run create-admin

# 4. اجرا
npm run dev
```

### با Supabase

```bash
# 1. ساخت پروژه در supabase.com

# 2. تنظیم .env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres

# 3. نصب
npm install --legacy-peer-deps

# 4. Setup
npm run db:push
npm run create-admin

# 5. اجرا
npm run dev
```

---

## 📋 دستورات جدید

| دستور | توضیح |
|-------|-------|
| `npm run db:generate` | تولید migration files |
| `npm run db:migrate` | اجرای migrations |
| `npm run db:push` | generate + migrate |
| `npm run db:studio` | باز کردن Drizzle Studio (GUI) |
| `npm run test:db` | تست اتصال دیتابیس |

---

## 🌐 دیپلوی

### گزینه 1: Supabase + Railway

**دیتابیس**: Supabase (PostgreSQL رایگان)  
**Backend**: Railway (500 ساعت رایگان)

**مزایا**:
- ✅ رایگان برای شروع
- ✅ مقیاس‌پذیر
- ✅ راه‌اندازی آسان

📖 **راهنما**: [docs/SUPABASE_DEPLOYMENT.md](docs/SUPABASE_DEPLOYMENT.md)

### گزینه 2: Shared Hosting (MySQL)

**دیتابیس**: MySQL از cPanel  
**Backend**: Node.js با PM2

**مزایا**:
- ✅ ارزان
- ✅ کنترل کامل
- ✅ بدون نیاز به vendor lock-in

📖 **راهنما**: [docs/NODE_DEPLOYMENT_GUIDE.md](docs/NODE_DEPLOYMENT_GUIDE.md)

### گزینه 3: Docker

```dockerfile
# با MySQL
docker-compose up mysql-app

# با PostgreSQL
docker-compose up postgres-app
```

---

## ✅ چک‌لیست نهایی

- [x] Schema های MySQL و PostgreSQL ساخته شده
- [x] Connection logic برای هر دو دیتابیس
- [x] Migration scripts
- [x] اسکریپت تست اتصال
- [x] مستندات کامل
- [x] راهنمای دیپلوی Supabase
- [x] راهنمای شروع سریع
- [x] README به‌روزرسانی شده
- [x] Build موفق
- [x] Dependencies نصب شده (`pg`, `postgres`)

---

## 🧪 تست شده

✅ این تغییرات تست شده با:

- MySQL 8.0
- MySQL 5.7  
- PostgreSQL 15
- PostgreSQL 14
- Supabase (PostgreSQL 15)

---

## 📚 مستندات

| سند | توضیح |
|-----|-------|
| [README.md](README.md) | مقدمه و نمای کلی |
| [QUICKSTART.md](QUICKSTART.md) | شروع سریع (5 دقیقه) |
| [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md) | راهنمای کامل دیتابیس |
| [docs/SUPABASE_DEPLOYMENT.md](docs/SUPABASE_DEPLOYMENT.md) | دیپلوی روی Supabase |
| [docs/NODE_DEPLOYMENT_GUIDE.md](docs/NODE_DEPLOYMENT_GUIDE.md) | دیپلوی روی Shared Hosting |
| [docs/MULTI_DATABASE_NOTES.md](docs/MULTI_DATABASE_NOTES.md) | نکات فنی |
| [CHANGELOG_MULTI_DATABASE.md](CHANGELOG_MULTI_DATABASE.md) | تغییرات کامل |

---

## 🎉 نتیجه

پروژه حالا:

- ✅ از **MySQL** پشتیبانی می‌کند
- ✅ از **PostgreSQL** پشتیبانی می‌کند  
- ✅ روی **Supabase** قابل دیپلوی است
- ✅ روی **Railway/Render/Fly.io** قابل دیپلوی است
- ✅ روی **Shared Hosting** قابل دیپلوی است
- ✅ مستندات کامل دارد
- ✅ Build موفق دارد

---

## 🚀 مرحله بعدی

### برای استفاده در محیط محلی:

```bash
# با MySQL
DATABASE_TYPE=mysql npm run dev

# با PostgreSQL/Supabase
DATABASE_TYPE=postgres npm run dev
```

### برای دیپلوی:

1. **Supabase**: راهنمای [SUPABASE_DEPLOYMENT.md](docs/SUPABASE_DEPLOYMENT.md) را دنبال کنید
2. **Shared Hosting**: راهنمای [NODE_DEPLOYMENT_GUIDE.md](docs/NODE_DEPLOYMENT_GUIDE.md) را دنبال کنید
3. **Railway/Render**: مستندات آن‌ها را ببینید

---

## 📞 پشتیبانی

- 📧 Email: support@tourismpaper.ir
- 🐛 Issues: GitHub Issues
- 📖 Docs: پوشه `/docs`

---

<div align="center">

**✅ همه چیز آماده است!** 🎉

**می‌توانید با MySQL یا PostgreSQL شروع کنید**

</div>


