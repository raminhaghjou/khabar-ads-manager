# ⚡ راهنمای شروع سریع

این راهنما به شما کمک می‌کند در کمتر از **5 دقیقه** پروژه را راه‌اندازی کنید.

---

## 🎯 سناریو 1: استفاده از MySQL (محلی)

### 1️⃣ نصب MySQL

اگر MySQL ندارید:
- **Windows**: [دانلود MySQL Installer](https://dev.mysql.com/downloads/installer/)
- **macOS**: `brew install mysql && brew services start mysql`
- **Linux**: `sudo apt install mysql-server && sudo systemctl start mysql`

### 2️⃣ ایجاد دیتابیس

```bash
mysql -u root -p

CREATE DATABASE khabar_ads_manager;
EXIT;
```

### 3️⃣ نصب پروژه

```bash
# Clone
git clone <repository-url>
cd khabar_ads_manager

# Install
npm install

# تنظیم .env
cp .env.example .env
```

ویرایش `.env`:
```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://root:YOUR_PASSWORD@localhost:3306/khabar_ads_manager
JWT_SECRET=your-random-32-character-secret-key
```

### 4️⃣ راه‌اندازی دیتابیس

```bash
npm run db:push
npm run create-admin
```

### 5️⃣ اجرا

```bash
npm run dev
```

✅ **باز کنید**: http://localhost:3000

---

## 🎯 سناریو 2: استفاده از Supabase (رایگان)

### 1️⃣ ساخت پروژه Supabase

1. به [supabase.com](https://supabase.com) بروید
2. ثبت‌نام کنید
3. **New Project** → نام: `khabar-ads`
4. رمز عبور را یادداشت کنید
5. صبر کنید تا پروژه ساخته شود (2-3 دقیقه)

### 2️⃣ دریافت Connection String

1. **Settings** → **Database**
2. **Connection String** → **URI**
3. کپی کنید و `[YOUR-PASSWORD]` را جایگزین کنید

### 3️⃣ نصب پروژه

```bash
# Clone
git clone <repository-url>
cd khabar_ads_manager

# Install (با PostgreSQL driver)
npm install --legacy-peer-deps

# تنظیم .env
cp .env.example .env
```

ویرایش `.env`:
```env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.xxxxx.supabase.co:5432/postgres
JWT_SECRET=your-random-32-character-secret-key
```

### 4️⃣ راه‌اندازی دیتابیس

```bash
npm run db:push
npm run create-admin
```

### 5️⃣ اجرا

```bash
npm run dev
```

✅ **باز کنید**: http://localhost:3000

---

## 🧪 تست اتصال دیتابیس

```bash
npm run test:db
```

اگر موفق بود:
```
✅ Connected successfully to MYSQL!
✅ Test query successful
✨ Database connection is working perfectly!
```

---

## 📝 ورود به سیستم

- **URL**: http://localhost:3000
- **یوزرنیم**: admin (یا همان که در `create-admin` وارد کردید)
- **پسورد**: همان که در `create-admin` وارد کردید

---

## 🚀 دیپلوی

### Railway (رایگان)

```bash
# 1. Login
railway login

# 2. ساخت پروژه
railway init

# 3. تنظیم متغیرها
railway variables set DATABASE_TYPE=postgres
railway variables set DATABASE_URL="postgresql://..."
railway variables set JWT_SECRET="your-secret"

# 4. دیپلوی
railway up
```

### Render (رایگان)

1. به [render.com](https://render.com) بروید
2. **New** → **Web Service**
3. وصل کردن GitHub
4. **Build Command**: `npm install && npm run build`
5. **Start Command**: `npm start`
6. اضافه کردن Environment Variables
7. **Create Web Service**

---

## 🛠️ دستورات مهم

```bash
# Development
npm run dev              # اجرای dev server

# Database
npm run db:push          # ایجاد/به‌روزرسانی جداول
npm run db:studio        # باز کردن Drizzle Studio (GUI)
npm run test:db          # تست اتصال دیتابیس

# Production
npm run build            # Build برای production
npm start                # اجرای production server

# Utilities
npm run create-admin     # ساخت کاربر admin
npm run check            # بررسی TypeScript
npm run format           # فرمت کد
```

---

## 🐛 مشکلات رایج

### MySQL: Access denied

```bash
# در MySQL
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
FLUSH PRIVILEGES;
```

### Port 3000 در حال استفاده است

فایل `.env` را ویرایش کنید:
```env
PORT=3001
```

### خطای npm install

```bash
npm install --legacy-peer-deps
```

### Cannot find module

```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

---

## 📚 مستندات بیشتر

- [راهنمای کامل دیتابیس](docs/DATABASE_SETUP.md)
- [دیپلوی روی Supabase](docs/SUPABASE_DEPLOYMENT.md)
- [دیپلوی روی Shared Hosting](docs/NODE_DEPLOYMENT_GUIDE.md)

---

## ❓ سوالات؟

- 📧 Email: support@tourismpaper.ir
- 🐛 [GitHub Issues](https://github.com/your-username/khabar-ads-manager/issues)

---

✅ **همین! حالا می‌توانید شروع کنید!** 🚀


