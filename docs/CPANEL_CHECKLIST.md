# چک‌لیست استقرار روی cPanel

## ✅ قبل از آپلود

- [ ] Build گرفته شده: `npm run build`
- [ ] فایل‌های `dist/` بررسی شده‌اند
- [ ] دیتابیس MySQL ایجاد شده
- [ ] Schema اجرا شده (`database/schema.sql`)

## ✅ ساختار فایل‌ها در cPanel

```
/home/khabargr/doulati-ads.khabarint.ir/
├── index.js          ✅ باید اینجا باشد
├── package.json      ✅ باید اینجا باشد  
├── node_modules/     ✅ پس از npm install
└── public/          ✅ پوشه public
    ├── index.html   ✅ باید اینجا باشد (نه در root!)
    └── assets/      ✅ فایل‌های JS و CSS
```

**⚠️ مهم**: 
- `index.html` باید **فقط** در `public/` باشد
- اگر `index.html` در root هم هست، آن را **حذف** کنید

## ✅ تنظیمات Node.js App

در cPanel → Setup Node.js App:

- [ ] Application created
- [ ] Node.js version: `20.19.x` یا `22.12.x`
- [ ] Application mode: `Production`
- [ ] Application root: `/home/khabargr/doulati-ads.khabarint.ir`
- [ ] Application startup file: `index.js` ⚠️
- [ ] Application entry point: `index.js` ⚠️
- [ ] Application status: **Running** ⚠️

## ✅ Environment Variables

در Setup Node.js App → Environment Variables:

- [ ] `NODE_ENV=production`
- [ ] `PORT=3000` (یا پورت دیگری که cPanel داده)
- [ ] `DATABASE_URL=mysql://user:pass@localhost:3306/dbname`
- [ ] `JWT_SECRET=یک-رشته-تصادفی-امن`
- [ ] `VITE_APP_TITLE=مدیر آگهی خبر`

## ✅ Dependencies

از Terminal:
```bash
cd /home/khabargr/doulati-ads.khabarint.ir
npm install --production --legacy-peer-deps
```

- [ ] `node_modules/` ایجاد شده
- [ ] خطایی در نصب نبوده

## ✅ تست

### تست 1: Health Check
در مرورگر:
```
https://doulati-ads.khabarint.ir/api/health
```
باید JSON ببینید: `{"status":"ok",...}`

- [ ] Health check کار می‌کند

### تست 2: صفحه اصلی
در مرورگر:
```
https://doulati-ads.khabarint.ir/
```
باید صفحه Login را ببینید

- [ ] صفحه Login نمایش داده می‌شود

### تست 3: Login
- Username: `admin`
- Password: `admin123`

- [ ] Login موفق است
- [ ] به صفحه اصلی منتقل می‌شود

### تست 4: Console
در Browser Console (F12):
- [ ] خطای 404 برای `/api/trpc` نیست
- [ ] خطای JSON parsing نیست

## 🔧 اگر مشکل دارید

### مشکل: 404 برای `/api/trpc`

1. ✅ سرور Node.js Running است؟
2. ✅ `index.js` در root است؟
3. ✅ Application startup file = `index.js`؟
4. ✅ Logs را بررسی کنید

### مشکل: `index.html` در root است

1. `index.html` را از root **حذف** کنید
2. مطمئن شوید که فقط در `public/` است

### مشکل: Dependencies نصب نشده

```bash
cd /home/khabargr/doulati-ads.khabarint.ir
npm install --production --legacy-peer-deps
```

### مشکل: Port در حال استفاده

در Environment Variables، `PORT` را تغییر دهید.

## 📞 اطلاعات برای پشتیبانی

اگر مشکل حل نشد، این اطلاعات را ارسال کنید:

1. Screenshot از Setup Node.js App
2. Screenshot از File Manager (ساختار فایل‌ها)
3. Logs از Setup Node.js App
4. Browser Console errors
5. Network tab (درخواست `/api/trpc`)






