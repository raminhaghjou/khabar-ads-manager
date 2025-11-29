# 🚀 راهنمای دیپلوی روی Supabase

این راهنما به شما کمک می‌کند تا پروژه مدیر آگهی خبر را روی **Supabase** دیپلوی کنید.

## 📋 پیش‌نیازها

1. حساب کاربری Supabase: [https://supabase.com](https://supabase.com)
2. Supabase CLI نصب شده: [راهنمای نصب](https://supabase.com/docs/guides/cli)
3. Node.js نسخه 18 یا بالاتر
4. Git

---

## 🗂️ بخش 1: راه‌اندازی پروژه Supabase

### 1. ساخت پروژه جدید در Supabase

1. به [Dashboard Supabase](https://app.supabase.com) بروید
2. روی **"New Project"** کلیک کنید
3. نام پروژه را `khabar-ads-manager` بگذارید
4. رمز عبور دیتابیس را انتخاب کنید (این رمز را یادداشت کنید!)
5. Region را انتخاب کنید (پیشنهاد: نزدیک‌ترین region به کاربران شما)
6. روی **"Create new project"** کلیک کنید

⏱️ **صبر کنید**: ساخت پروژه 2-3 دقیقه طول می‌کشد.

---

### 2. دریافت اطلاعات اتصال دیتابیس

بعد از ساخت پروژه:

1. به **Settings** → **Database** بروید
2. در بخش **Connection String**، گزینه **URI** را انتخاب کنید
3. رشته اتصال را کپی کنید (مثال):

```
postgresql://postgres:[YOUR-PASSWORD]@db.abcdefghijklm.supabase.co:5432/postgres
```

4. `[YOUR-PASSWORD]` را با رمز عبوری که در مرحله 1 تنظیم کردید جایگزین کنید

---

## ⚙️ بخش 2: پیکربندی محلی (Local)

### 1. نصب Dependencies

```bash
# نصب PostgreSQL driver
npm install pg postgres --save

# نصب dependencies
npm install
```

### 2. ایجاد فایل `.env`

فایل `.env` را در root پروژه ایجاد کنید:

```bash
# کپی کردن از template
cp .env.example .env
```

محتوای `.env`:

```env
# Environment
NODE_ENV=production
PORT=3000

# Database - PostgreSQL/Supabase
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres

# JWT Secret (یک رشته تصادفی 32+ کاراکتری)
JWT_SECRET=your-super-secure-random-jwt-secret-min-32-chars

# Frontend
VITE_APP_ID=khabar-ads
VITE_APP_TITLE=مدیر آگهی خبر
```

⚠️ **مهم**: مقادیر `DATABASE_URL` و `JWT_SECRET` را با اطلاعات واقعی جایگزین کنید.

---

### 3. ایجاد و اجرای Migrations

```bash
# تولید migration برای PostgreSQL
DATABASE_TYPE=postgres npm run db:generate

# اجرای migrations روی Supabase
npm run db:migrate
```

✅ اگر موفق بود، باید پیغام زیر را ببینید:
```
✅ Migrations completed successfully for POSTGRES
```

---

### 4. ایجاد کاربر Admin

```bash
npm run create-admin
```

یوزرنیم و پسورد admin را یادداشت کنید!

---

### 5. تست محلی با Supabase

```bash
# Build
npm run build

# اجرا
npm start
```

سایت روی `http://localhost:3000` بالا می‌آید.

---

## ☁️ بخش 3: دیپلوی Backend روی Supabase Functions (اختیاری)

Supabase از **Edge Functions** پشتیبانی می‌کند، اما برای این پروژه توصیه می‌شود از یک سرویس Node.js مانند **Railway**، **Render**، یا **Fly.io** استفاده کنید.

---

## 🌐 بخش 4: دیپلوی روی Railway (پیشنهادی)

### چرا Railway؟
- پشتیبانی کامل از Node.js
- دیپلوی آسان با Git
- رایگان تا 500 ساعت ماهانه
- پشتیبانی از environment variables

### مراحل:

#### 1. ایجاد حساب در Railway

1. به [Railway.app](https://railway.app) بروید
2. با GitHub یا Email ثبت‌نام کنید

#### 2. ساخت پروژه جدید

1. روی **"New Project"** کلیک کنید
2. **"Deploy from GitHub repo"** را انتخاب کنید
3. مخزن Git پروژه را انتخاب کنید

#### 3. تنظیم Environment Variables

در تنظیمات پروژه Railway، این متغیرها را اضافه کنید:

```
NODE_ENV=production
PORT=3000
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
JWT_SECRET=your-super-secure-random-jwt-secret-min-32-chars
```

#### 4. تنظیم Build Command

در **Settings** → **Build**:

```bash
npm install && npm run build
```

#### 5. تنظیم Start Command

در **Settings** → **Deploy**:

```bash
npm start
```

#### 6. دیپلوی

روی **"Deploy"** کلیک کنید. Railway به صورت خودکار build و deploy می‌کند.

✅ بعد از دیپلوی، یک URL دریافت می‌کنید مثل:
```
https://khabar-ads-manager.up.railway.app
```

---

## 🌐 بخش 5: دیپلوی روی Render

### مراحل:

#### 1. ایجاد حساب در Render

[Render.com](https://render.com)

#### 2. ساخت Web Service جدید

1. روی **"New +"** → **"Web Service"** کلیک کنید
2. مخزن GitHub را وصل کنید

#### 3. تنظیمات:

- **Name**: `khabar-ads-manager`
- **Environment**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Plan**: Free (یا Starter)

#### 4. Environment Variables

```
NODE_ENV=production
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
JWT_SECRET=your-super-secure-random-jwt-secret-min-32-chars
```

#### 5. Deploy

روی **"Create Web Service"** کلیک کنید.

---

## 🚀 بخش 6: دیپلوی روی Fly.io

### مراحل:

#### 1. نصب Fly CLI

```bash
# macOS/Linux
curl -L https://fly.io/install.sh | sh

# Windows
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
```

#### 2. Login

```bash
fly auth login
```

#### 3. ایجاد فایل `fly.toml`

در root پروژه:

```toml
app = "khabar-ads-manager"
primary_region = "ams"

[build]
  builder = "heroku/buildpacks:20"

[env]
  NODE_ENV = "production"
  PORT = "8080"
  DATABASE_TYPE = "postgres"

[[services]]
  http_checks = []
  internal_port = 8080
  processes = ["app"]
  protocol = "tcp"

  [[services.ports]]
    force_https = true
    handlers = ["http"]
    port = 80

  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443

  [[services.tcp_checks]]
    grace_period = "1s"
    interval = "15s"
    restart_limit = 0
    timeout = "2s"
```

#### 4. تنظیم Secrets

```bash
fly secrets set DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
fly secrets set JWT_SECRET="your-super-secure-random-jwt-secret"
```

#### 5. Deploy

```bash
fly deploy
```

---

## 🔒 بخش 7: امنیت

### 1. Row Level Security (RLS) در Supabase

برای افزایش امنیت، RLS را فعال کنید:

```sql
-- فعال کردن RLS برای جدول users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- فقط admin ها می‌توانند users را ببینند
CREATE POLICY "Admin can view users" ON users
  FOR SELECT
  USING (auth.role() = 'admin');

-- هر کاربر فقط اطلاعات خودش را می‌بیند
CREATE POLICY "Users can view own data" ON users
  FOR SELECT
  USING (auth.uid() = id);
```

### 2. Backup دیتابیس

Supabase به صورت خودکار backup روزانه می‌گیرد (در پلن‌های پولی).

برای backup دستی:

```bash
# Export
pg_dump "postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres" > backup.sql

# Import
psql "postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres" < backup.sql
```

---

## 📊 بخش 8: مانیتورینگ

### Supabase Dashboard

1. به [Dashboard](https://app.supabase.com) بروید
2. **Database** → **Tables**: مشاهده جداول
3. **API Docs**: مستندات API خودکار
4. **Logs**: لاگ‌های سیستم

### Railway/Render Monitoring

- **Railway**: تب "Metrics" برای CPU, Memory, Network
- **Render**: تب "Metrics" و "Logs"

---

## 🛠️ بخش 9: Troubleshooting

### مشکل 1: Cannot connect to database

```bash
# تست اتصال
psql "postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"
```

اگر خطا داد:
- IP شما را به allowlist اضافه کنید (Settings → Database → Connection Pooling)
- رمز عبور را چک کنید

### مشکل 2: Migrations failed

```bash
# پاک کردن migrations قبلی
rm -rf drizzle/migrations/*

# تولید دوباره
DATABASE_TYPE=postgres npm run db:generate

# اجرا
npm run db:migrate
```

### مشکل 3: JWT Secret error

مطمئن شوید `JWT_SECRET` حداقل 32 کاراکتر است:

```bash
# تولید یک secret تصادفی
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 📚 منابع بیشتر

- [Supabase Documentation](https://supabase.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)
- [Fly.io Documentation](https://fly.io/docs)
- [Drizzle ORM - PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql)

---

## ✅ Checklist نهایی

- [ ] پروژه Supabase ساخته شده
- [ ] دیتابیس متصل و migrations اجرا شده
- [ ] کاربر admin ساخته شده
- [ ] `.env` با اطلاعات صحیح
- [ ] Build موفق (`npm run build`)
- [ ] تست محلی موفق
- [ ] دیپلوی روی Railway/Render/Fly.io
- [ ] Environment variables تنظیم شده
- [ ] سایت از طریق URL عمومی قابل دسترس است
- [ ] لاگین با کاربر admin موفق

---

🎉 **تبریک! پروژه شما روی Supabase در حال اجراست!**


