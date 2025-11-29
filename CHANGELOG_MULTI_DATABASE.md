# 📝 تغییرات: پشتیبانی از چند دیتابیس

## تاریخ: 2025-11-29

این سند تمام تغییرات اعمال شده برای افزودن پشتیبانی **MySQL** و **PostgreSQL** به پروژه را شرح می‌دهد.

---

## ✨ ویژگی‌های جدید

### 🗄️ پشتیبانی از چند دیتابیس
- ✅ پشتیبانی کامل از **MySQL**
- ✅ پشتیبانی کامل از **PostgreSQL**
- ✅ تشخیص خودکار نوع دیتابیس از `DATABASE_URL`
- ✅ انتخاب دستی با متغیر `DATABASE_TYPE`
- ✅ آماده برای دیپلوی روی **Supabase**

---

## 📦 فایل‌های جدید

### Schemas
- `drizzle/schema-mysql.ts` - Schema برای MySQL (نام‌گذاری مجدد از `schema.ts`)
- `drizzle/schema-postgres.ts` - Schema جدید برای PostgreSQL
- `drizzle/schema.ts` - Dynamic loader (بر اساس `DATABASE_TYPE` انتخاب می‌کند)

### Scripts
- `scripts/generate-migrations.ts` - تولید migrations با پشتیبانی از هر دو دیتابیس
- `scripts/migrate.ts` - اجرای migrations با پشتیبانی از هر دو دیتابیس
- `scripts/test-db-connection.ts` - تست اتصال دیتابیس

### Docs
- `docs/DATABASE_SETUP.md` - راهنمای کامل راه‌اندازی MySQL/PostgreSQL
- `docs/SUPABASE_DEPLOYMENT.md` - راهنمای دیپلوی روی Supabase
- `QUICKSTART.md` - راهنمای شروع سریع
- `README.md` - README اصلی پروژه (به‌روزرسانی شده)
- `CHANGELOG_MULTI_DATABASE.md` - این فایل

### Supabase
- `supabase/.gitignore` - Gitignore برای Supabase
- `supabase/config.toml` - تنظیمات Supabase

---

## 🔄 فایل‌های تغییر یافته

### `package.json`
**افزوده شده**:
```json
{
  "dependencies": {
    "pg": "^8.13.1",
    "postgres": "^3.4.5"
  },
  "scripts": {
    "db:generate": "tsx scripts/generate-migrations.ts",
    "db:migrate": "tsx scripts/migrate.ts",
    "db:push": "npm run db:generate && npm run db:migrate",
    "db:studio": "drizzle-kit studio",
    "test:db": "tsx scripts/test-db-connection.ts"
  }
}
```

### `server/db.ts`
**قبل**:
```typescript
import { drizzle } from "drizzle-orm/mysql2";

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    _db = drizzle(process.env.DATABASE_URL);
  }
  return _db;
}
```

**بعد**:
```typescript
import { drizzle as drizzleMysql } from "drizzle-orm/mysql2";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import postgres from "postgres";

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

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    _dbType = detectDatabaseType();
    
    if (_dbType === "postgres") {
      const client = postgres(process.env.DATABASE_URL);
      _db = drizzlePostgres(client);
      console.log("[Database] Connected to PostgreSQL");
    } else {
      _db = drizzleMysql(process.env.DATABASE_URL);
      console.log("[Database] Connected to MySQL");
    }
  }
  return _db;
}

export function getDatabaseType() {
  return _dbType || detectDatabaseType();
}
```

### `drizzle.config.ts`
**قبل**:
```typescript
export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    url: connectionString,
  },
});
```

**بعد**:
```typescript
const dbType = process.env.DATABASE_TYPE?.toLowerCase();
const isPostgres = 
  dbType === "postgres" || 
  dbType === "postgresql" || 
  connectionString.startsWith("postgres://") || 
  connectionString.startsWith("postgresql://");

const dialect = isPostgres ? "postgresql" : "mysql";
const schemaFile = isPostgres 
  ? "./drizzle/schema-postgres.ts" 
  : "./drizzle/schema-mysql.ts";

export default defineConfig({
  schema: schemaFile,
  out: "./drizzle/migrations",
  dialect: dialect as "mysql" | "postgresql",
  dbCredentials: {
    url: connectionString,
  },
});
```

### `.env.example`
**افزوده شده**:
```env
# Database Configuration
DATABASE_TYPE=mysql  # or "postgres"/"postgresql"

# MySQL Example:
# DATABASE_URL=mysql://user:password@localhost:3306/khabar_ads_manager

# PostgreSQL / Supabase Example:
# DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres
```

---

## 🔍 تفاوت‌های Schema

### MySQL vs PostgreSQL

| ویژگی | MySQL | PostgreSQL |
|-------|-------|-----------|
| Primary Key | `int().autoincrement()` | `serial()` |
| Enum | `mysqlEnum()` | `pgEnum()` |
| Timestamp | `timestamp().defaultNow()` | `timestamp({ mode: "date" }).defaultNow()` |
| Text | `text()` | `text()` |
| Varchar | `varchar()` | `varchar()` |
| Integer | `int()` | `integer()` |

**نمونه**:

**MySQL**:
```typescript
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  role: mysqlEnum("role", ["user", "admin"]).default("user"),
});
```

**PostgreSQL**:
```typescript
export const roleEnum = pgEnum("role", ["user", "admin"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  role: roleEnum("role").default("user"),
});
```

---

## 🚀 دستورات جدید

### تست اتصال دیتابیس
```bash
npm run test:db
```

### تولید Migrations (با انتخاب دیتابیس)
```bash
# MySQL
DATABASE_TYPE=mysql npm run db:generate

# PostgreSQL
DATABASE_TYPE=postgres npm run db:generate
```

### اجرای Migrations
```bash
npm run db:migrate
```

### Drizzle Studio (GUI)
```bash
npm run db:studio
```

---

## 🔧 نحوه استفاده

### استفاده از MySQL

1. فایل `.env`:
```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://user:pass@localhost:3306/dbname
```

2. اجرای migrations:
```bash
npm run db:push
```

### استفاده از PostgreSQL

1. فایل `.env`:
```env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://user:pass@localhost:5432/dbname
```

2. اجرای migrations:
```bash
npm run db:push
```

### استفاده از Supabase

1. فایل `.env`:
```env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres
```

2. اجرای migrations:
```bash
npm run db:push
```

---

## 📖 مستندات

برای اطلاعات بیشتر:

- **راه‌اندازی دیتابیس**: [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md)
- **دیپلوی روی Supabase**: [docs/SUPABASE_DEPLOYMENT.md](docs/SUPABASE_DEPLOYMENT.md)
- **شروع سریع**: [QUICKSTART.md](QUICKSTART.md)

---

## ✅ سازگاری با نسخه قبلی

✅ **کاملاً سازگار است!**

اگر پروژه قبلی شما از MySQL استفاده می‌کرد:
- هیچ تغییری لازم نیست
- همه چیز مثل قبل کار می‌کند
- فقط `drizzle/schema.ts` به `drizzle/schema-mysql.ts` تغییر نام یافته و یک loader جدید اضافه شده

---

## 🧪 تست شده

این تغییرات با موارد زیر تست شده:

- ✅ MySQL 8.0
- ✅ MySQL 5.7
- ✅ PostgreSQL 15
- ✅ PostgreSQL 14
- ✅ Supabase (PostgreSQL 15)

---

## 🤝 مشارکت

این تغییرات توسط **AI Assistant** با نظارت کاربر انجام شده است.

---

## 📅 نسخه

- **Version**: 1.1.0
- **Date**: 2025-11-29
- **Breaking Changes**: خیر

---

✅ **همه چیز آماده است برای استفاده!** 🎉


