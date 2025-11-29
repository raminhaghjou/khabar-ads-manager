# راهنمای Migration از OAuth به Username/Password

این سند راهنمای تغییر سیستم احراز هویت از OAuth به Username/Password است.

## تغییرات انجام شده

1. ✅ Schema دیتابیس تغییر یافت (username/password اضافه شد)
2. ✅ سیستم احراز هویت ساده با JWT ایجاد شد
3. ✅ صفحه Login ایجاد شد
4. ✅ OAuth routes حذف شدند
5. ✅ اسکریپت ایجاد کاربر admin اضافه شد

## مراحل Migration

### 1. اجرای Migration دیتابیس

```bash
# ایجاد migration
npm run db:push

# یا به صورت دستی:
# فایل drizzle/0002_add_username_password.sql را اجرا کنید
```

### 2. ایجاد کاربر Admin

```bash
# با مقادیر پیش‌فرض (username: admin, password: admin123)
npm run create-admin

# یا با متغیرهای محیطی:
ADMIN_USERNAME=admin ADMIN_PASSWORD=your-secure-password npm run create-admin
```

### 3. حذف متغیرهای OAuth از .env

می‌توانید این متغیرها را از `.env` حذف کنید:
- `VITE_APP_ID`
- `VITE_OAUTH_PORTAL_URL`
- `OAUTH_SERVER_URL`
- `OWNER_OPEN_ID`

### 4. متغیرهای جدید (اختیاری)

می‌توانید این متغیرها را برای ایجاد کاربر admin اضافه کنید:
```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
ADMIN_NAME=مدیر سیستم
ADMIN_EMAIL=admin@example.com
```

## استفاده

### ورود به سیستم

1. به آدرس `/login` بروید
2. با username و password وارد شوید
3. کاربر admin پیش‌فرض:
   - Username: `admin`
   - Password: `admin123`

⚠️ **مهم**: حتماً پس از اولین ورود، رمز عبور را تغییر دهید!

### ایجاد کاربر جدید

در حال حاضر باید از طریق دیتابیس یا اسکریپت کاربر جدید ایجاد کنید. می‌توانید اسکریپت `createAdminUser.ts` را به عنوان الگو استفاده کنید.

## نکات امنیتی

1. ✅ رمزهای عبور با bcrypt hash می‌شوند
2. ✅ Session tokens با JWT و HS256 امضا می‌شوند
3. ✅ Cookies با httpOnly و secure flag تنظیم شده‌اند
4. ⚠️ حتماً `JWT_SECRET` را در production تغییر دهید
5. ⚠️ حتماً رمز عبور admin پیش‌فرض را تغییر دهید

## مشکلات احتمالی

### خطای "Cannot find module 'bcryptjs'"
```bash
npm install bcryptjs --legacy-peer-deps
```

### خطای Schema
اگر migration اجرا نشد، می‌توانید به صورت دستی فایل SQL را اجرا کنید.

### کاربر admin ایجاد نشد
```bash
npm run create-admin
```

## فایل‌های تغییر یافته

- `drizzle/schema.ts` - Schema دیتابیس
- `server/_core/auth.ts` - سیستم احراز هویت جدید
- `server/_core/context.ts` - Context بدون OAuth SDK
- `server/routers.ts` - اضافه شدن route login
- `server/db.ts` - توابع جدید برای username/password
- `client/src/pages/Login.tsx` - صفحه Login جدید
- `client/src/const.ts` - حذف OAuth URL
- `client/src/App.tsx` - اضافه شدن route /login

