# 📝 یادداشت‌های مهم: پشتیبانی چند دیتابیس

## 🏗️ معماری

این پروژه از یک معماری **هیبریدی** برای پشتیبانی از چند دیتابیس استفاده می‌کند:

### Schema Files

1. **`drizzle/schema-mysql.ts`** - Schema کامل برای MySQL
2. **`drizzle/schema-postgres.ts`** - Schema کامل برای PostgreSQL  
3. **`drizzle/schema.ts`** - Re-export از `schema-mysql.ts` (به عنوان default)

### چرا این معماری؟

**مشکل اولیه**: Dynamic imports در runtime با esbuild bundling مشکل دارد.

**راه‌حل**: 
- Schema به صورت static از `schema.ts` import می‌شود (همیشه MySQL)
- Connection به صورت dynamic انتخاب می‌شود (MySQL یا PostgreSQL)
- Drizzle Kit از `drizzle.config.ts` برای انتخاب schema صحیح استفاده می‌کند

---

## 🔄 نحوه کار

### در زمان Development/Migrations

```typescript
// drizzle.config.ts
const isPostgres = /* تشخیص از DATABASE_TYPE یا DATABASE_URL */;
const schemaFile = isPostgres 
  ? "./drizzle/schema-postgres.ts"   // ← PostgreSQL schema
  : "./drizzle/schema-mysql.ts";     // ← MySQL schema

export default defineConfig({
  schema: schemaFile,
  dialect: isPostgres ? "postgresql" : "mysql",
  // ...
});
```

### در زمان Runtime

```typescript
// server/db.ts
import { users, advertisements, ... } from "../drizzle/schema";
// ↑ همیشه از schema.ts import می‌شود (که MySQL schema است)

export async function getDb() {
  const dbType = detectDatabaseType();
  
  if (dbType === "postgres") {
    const client = postgres(DATABASE_URL);
    return drizzlePostgres(client);  // ← PostgreSQL connection
  } else {
    return drizzleMysql(DATABASE_URL);  // ← MySQL connection
  }
}
```

**نکته مهم**: Schema structures کاملاً یکسان هستند (فقط type definitions فرق دارند)، پس Drizzle ORM می‌تواند با هر دو دیتابیس کار کند.

---

## ⚠️ محدودیت‌ها

### 1. تغییر دیتابیس در Runtime

❌ **نمی‌توانید** در یک پروژه build شده بین MySQL و PostgreSQL سوئیچ کنید.

✅ **باید** build جدید با schema مناسب ایجاد کنید.

**چرا؟**: Schema به صورت static در bundle شده است.

### 2. Migration Files

هر دیتابیس migration files خودش را دارد:

```
drizzle/migrations/
├── mysql/        # MySQL migrations
└── postgres/     # PostgreSQL migrations
```

**نکته**: Migrations در `drizzle/migrations/` ذخیره می‌شوند و باید جداگانه اجرا شوند.

---

## 🚀 بهترین روش‌ها (Best Practices)

### برای Production

#### سناریو 1: فقط MySQL
```bash
# .env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://...

# Build
npm run build

# Deploy
# → فقط با MySQL کار می‌کند
```

#### سناریو 2: فقط PostgreSQL
```bash
# .env  
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://...

# Build
npm run build

# Deploy
# → فقط با PostgreSQL کار می‌کند
```

#### سناریو 3: پشتیبانی از هر دو

**راه حل 1**: دو build جداگانه

```bash
# Build برای MySQL
DATABASE_TYPE=mysql npm run build
mv dist dist-mysql

# Build برای PostgreSQL  
DATABASE_TYPE=postgres npm run build
mv dist dist-postgres
```

**راه حل 2**: استفاده از Environment Variables در deployment

```bash
# Deploy به Railway با MySQL
railway variables set DATABASE_TYPE=mysql

# Deploy به Render با PostgreSQL
# در environment variables: DATABASE_TYPE=postgres
```

---

## 🔍 تشخیص خودکار

`server/db.ts` به صورت خودکار نوع دیتابیس را تشخیص می‌دهد:

```typescript
function detectDatabaseType(): "mysql" | "postgres" {
  // 1. اولویت با DATABASE_TYPE
  const dbType = process.env.DATABASE_TYPE?.toLowerCase();
  if (dbType === "postgres" || dbType === "postgresql") {
    return "postgres";
  }
  
  // 2. تشخیص از DATABASE_URL
  const dbUrl = process.env.DATABASE_URL || "";
  if (dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://")) {
    return "postgres";
  }
  
  // 3. پیش‌فرض: MySQL
  return "mysql";
}
```

---

## 🧪 تست

### تست اتصال

```bash
# MySQL
DATABASE_TYPE=mysql DATABASE_URL="mysql://..." npm run test:db

# PostgreSQL
DATABASE_TYPE=postgres DATABASE_URL="postgresql://..." npm run test:db
```

### تست Migrations

```bash
# MySQL
DATABASE_TYPE=mysql npm run db:generate
DATABASE_TYPE=mysql npm run db:migrate

# PostgreSQL
DATABASE_TYPE=postgres npm run db:generate
DATABASE_TYPE=postgres npm run db:migrate
```

---

## 📊 تفاوت‌های Schema

هر دو schema **ساختار یکسان** دارند، فقط type definitions فرق می‌کنند:

| Feature | MySQL | PostgreSQL |
|---------|-------|-----------|
| Primary Key | `int().autoincrement()` | `serial()` |
| Enum | `mysqlEnum("name", [...])` | `pgEnum("name", [...])` |
| Timestamp | `timestamp()` | `timestamp({ mode: "date" })` |

**مثال**:

```typescript
// MySQL
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  role: mysqlEnum("role", ["user", "admin"]),
});

// PostgreSQL
export const roleEnum = pgEnum("role", ["user", "admin"]);
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  role: roleEnum("role"),
});
```

**نتیجه**: Drizzle ORM می‌داند چگونه با هر دو کار کند!

---

## 🔮 آینده

### بهبودهای احتمالی

1. **True Dynamic Schema Loading**
   - استفاده از separate entrypoints
   - Build-time code generation

2. **Unified Migration System**
   - تبدیل خودکار migrations بین MySQL/PostgreSQL

3. **Docker Multi-Stage Builds**
   - Image های جداگانه برای MySQL و PostgreSQL

---

## ❓ سوالات متداول

### Q: آیا می‌توانم بدون rebuild بین دیتابیس‌ها سوئیچ کنم؟

**A**: خیر. باید build جدید ایجاد کنید.

### Q: چرا schema.ts همیشه MySQL است؟

**A**: به دلیل محدودیت esbuild در dynamic imports. این ساده‌ترین راه است.

### Q: آیا می‌توانم هر دو دیتابیس را همزمان استفاده کنم؟

**A**: نه، فقط یک دیتابیس در یک زمان.

### Q: چطور migration ها را sync نگه دارم؟

**A**: هر بار که schema تغییر کرد، هر دو را generate کنید:

```bash
DATABASE_TYPE=mysql npm run db:generate
DATABASE_TYPE=postgres npm run db:generate
```

---

## 📚 منابع

- [Drizzle ORM - Multiple Dialects](https://orm.drizzle.team/docs/overview)
- [esbuild - Bundling Considerations](https://esbuild.github.io/api/#bundle)

---

✅ **حالا می‌دانید چگونه سیستم کار می‌کند!**


