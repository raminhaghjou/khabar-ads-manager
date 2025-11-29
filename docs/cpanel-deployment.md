# راهنمای کامل استقرار روی cPanel

این سند مراحل کامل برای استقرار پروژه «مدیر آگهی خبر» روی هاست cPanel را توضیح می‌دهد.

## پیش‌نیازها

- **Node.js 20.19+ یا 22.12+** (از بخش Setup Node.js App در cPanel)
- **پایگاه داده MySQL 8**
- **دسترسی File Manager** در cPanel
- **دسترسی Terminal/SSH** (اختیاری اما توصیه می‌شود)

## مرحله ۱: آماده‌سازی در لوکال

### 1.1. ساخت Build

```bash
npm install --legacy-peer-deps
npm run build
```

این دستور دو خروجی ایجاد می‌کند:
- `dist/index.js` - سرور Node.js bundle شده
- `dist/public/` - فایل‌های استاتیک (HTML, CSS, JS)

### 1.2. بررسی فایل‌ها

پس از build، باید این ساختار را داشته باشید:
```
dist/
├── index.js          (سرور Express)
└── public/           (فایل‌های فرانت‌اند)
    ├── index.html
    ├── assets/
    └── ...
```

## مرحله ۲: ایجاد دیتابیس در cPanel

### 2.1. ایجاد دیتابیس

1. وارد cPanel شوید
2. به بخش **MySQL Databases** بروید
3. یک دیتابیس جدید ایجاد کنید (مثلاً `khabar_ads_manager`)
4. یک کاربر MySQL ایجاد کنید
5. کاربر را به دیتابیس اضافه کنید و تمام دسترسی‌ها را بدهید

### 2.2. اجرای Schema

**روش 1: از طریق phpMyAdmin (توصیه می‌شود)**
1. وارد **phpMyAdmin** شوید
2. دیتابیس خود را انتخاب کنید
3. به تب **SQL** بروید
4. محتوای فایل `database/schema.sql` را کپی و اجرا کنید

**روش 2: از طریق Terminal (اگر دسترسی دارید)**
```bash
mysql -u username -p database_name < database/schema.sql
```

### 2.3. ایجاد کاربر Admin

پس از اجرای schema، کاربر admin با این مشخصات ایجاد می‌شود:
- **Username**: `admin`
- **Password**: `admin123`

⚠️ **مهم**: حتماً پس از اولین ورود، رمز عبور را تغییر دهید!

## مرحله ۳: آپلود فایل‌ها

### 3.1. ساختار دایرکتوری در cPanel

در cPanel، معمولاً مسیر اپلیکیشن‌های Node.js این است:
```
/home/username/nodeapps/your-app-name/
```

یا:
```
/home/username/public_html/subdomain/
```

### 3.2. آپلود فایل‌ها

**مهم**: باید **کل محتوای پوشه `dist`** را آپلود کنید، نه فقط `dist/public`!

1. از طریق **File Manager** در cPanel:
   - به مسیر اپلیکیشن Node.js بروید
   - تمام فایل‌های داخل `dist` را آپلود کنید:
     - `index.js`
     - پوشه `public/` (با تمام محتویات)

2. ساختار نهایی باید این باشد:
```
/home/username/nodeapps/your-app/
├── index.js
├── package.json (از dist)
└── public/
    ├── index.html
    └── assets/
```

## مرحله ۴: تنظیم Node.js App در cPanel

### 4.1. ایجاد اپلیکیشن Node.js

1. در cPanel به بخش **Setup Node.js App** بروید
2. روی **Create Application** کلیک کنید
3. تنظیمات را به این صورت وارد کنید:
   - **Node.js version**: `20.19.x` یا `22.12.x`
   - **Application mode**: `Production`
   - **Application root**: مسیر دایرکتوری که فایل‌ها را آپلود کردید
   - **Application URL**: دامنه یا subdomain شما
   - **Application startup file**: `index.js`
   - **Application entry point**: `index.js`

### 4.2. نصب Dependencies

در بخش Terminal یا از طریق SSH:

```bash
cd /home/username/nodeapps/your-app/
npm install --production --legacy-peer-deps
```

یا اگر Terminal ندارید، می‌توانید از بخش **Terminal** در cPanel استفاده کنید.

## مرحله ۵: تنظیم متغیرهای محیطی

### 5.1. در cPanel

در بخش **Setup Node.js App**، روی اپلیکیشن خود کلیک کنید و به بخش **Environment Variables** بروید.

متغیرهای زیر را اضافه کنید:

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://username:password@localhost:3306/database_name
JWT_SECRET=یک-رشته-تصادفی-امن-حداقل-32-کاراکتر
VITE_APP_TITLE=مدیر آگهی خبر
```

**نکات مهم:**
- `DATABASE_URL`: اطلاعات دیتابیس که در مرحله 2 ایجاد کردید
- `JWT_SECRET`: یک رشته تصادفی و امن (می‌توانید از `openssl rand -base64 32` استفاده کنید)
- `PORT`: معمولاً cPanel خودش تنظیم می‌کند، اما می‌توانید 3000 بگذارید

### 5.2. متغیرهای اختیاری

این متغیرها را می‌توانید خالی بگذارید (اگر از Forge استفاده نمی‌کنید):
```env
BUILT_IN_FORGE_API_URL=
BUILT_IN_FORGE_API_KEY=
VITE_FRONTEND_FORGE_API_URL=
VITE_FRONTEND_FORGE_API_KEY=
```

## مرحله ۶: راه‌اندازی اپلیکیشن

1. در بخش **Setup Node.js App**، روی اپلیکیشن خود کلیک کنید
2. روی دکمه **Start** کلیک کنید
3. اگر خطایی داشت، روی **Restart** کلیک کنید

## مرحله ۷: اتصال دامنه

1. در بخش **Domains** یا **Subdomains** در cPanel
2. دامنه یا subdomain خود را به مسیر اپلیکیشن Node.js اشاره دهید
3. معمولاً cPanel این کار را خودکار انجام می‌دهد

## مرحله ۸: تست و ورود

1. به آدرس سایت خود بروید
2. باید صفحه Login را ببینید
3. با این مشخصات وارد شوید:
   - **Username**: `admin`
   - **Password**: `admin123`

## حل مشکلات رایج

### خطای "Unexpected token '<', "<!DOCTYPE "... is not valid JSON"

**علت**: مسیر API درست کار نمی‌کند یا سرور درست اجرا نشده است.

**راه‌حل**:
1. مطمئن شوید که **کل محتوای `dist`** را آپلود کرده‌اید (نه فقط `public`)
2. مطمئن شوید که `index.js` در root دایرکتوری است
3. در cPanel، Application startup file را `index.js` قرار دهید
4. اپلیکیشن را Restart کنید
5. در Console مرورگر، Network tab را بررسی کنید و ببینید `/api/trpc` چه پاسخی می‌دهد

### خطای "Cannot find module"

**راه‌حل**:
```bash
cd /path/to/your/app
npm install --production --legacy-peer-deps
```

### خطای اتصال به دیتابیس

**راه‌حل**:
1. `DATABASE_URL` را بررسی کنید
2. مطمئن شوید که کاربر MySQL دسترسی دارد
3. از `localhost` به جای IP استفاده کنید
4. پورت را بررسی کنید (معمولاً 3306)

### صفحه سفید یا 404

**راه‌حل**:
1. مطمئن شوید که پوشه `public` درست آپلود شده
2. فایل `index.html` در `public/` وجود دارد
3. Application URL در cPanel درست تنظیم شده

### خطای Port

**راه‌حل**:
- در cPanel، معمولاً Port خودکار تنظیم می‌شود
- اگر خطا داد، در Environment Variables، `PORT` را تنظیم کنید
- یا در `index.js` بررسی کنید که از `process.env.PORT` استفاده می‌کند

## مدیریت کاربران

پس از ورود به عنوان admin، می‌توانید:

1. **مدیریت کاربران**: از منوی بالا، روی "مدیریت کاربران" کلیک کنید
   - ایجاد کاربر جدید
   - ویرایش کاربر
   - تغییر رمز عبور کاربر
   - حذف کاربر

2. **تغییر رمز عبور خود**: از منوی بالا، روی "تغییر رمز عبور" کلیک کنید

## نکات امنیتی

1. ✅ حتماً رمز عبور admin پیش‌فرض را تغییر دهید
2. ✅ `JWT_SECRET` را یک رشته تصادفی و امن قرار دهید
3. ✅ از رمزهای عبور قوی برای کاربران استفاده کنید
4. ✅ دسترسی به دیتابیس را محدود کنید
5. ✅ از backup منظم استفاده کنید

## پشتیبان‌گیری

### Backup دیتابیس

از طریق phpMyAdmin:
1. دیتابیس را انتخاب کنید
2. به تب **Export** بروید
3. **Quick** یا **Custom** را انتخاب کنید
4. **Go** را بزنید

### Backup فایل‌ها

از طریق File Manager:
- تمام فایل‌های اپلیکیشن را دانلود کنید

## به‌روزرسانی

برای به‌روزرسانی:

1. Build جدید بگیرید: `npm run build`
2. فایل‌های جدید را آپلود کنید (فقط فایل‌های تغییر یافته)
3. در Terminal: `npm install --production --legacy-peer-deps`
4. اپلیکیشن را Restart کنید

## ساختار نهایی در cPanel

```
/home/username/nodeapps/your-app/
├── index.js              (سرور Express)
├── package.json          (dependencies)
├── node_modules/        (پس از npm install)
└── public/              (فایل‌های فرانت‌اند)
    ├── index.html
    └── assets/
        ├── index-xxx.js
        └── index-xxx.css
```

## پشتیبانی

اگر مشکلی داشتید:
1. Logs را در cPanel بررسی کنید
2. Console مرورگر را بررسی کنید
3. Network tab را بررسی کنید
4. Terminal errors را بررسی کنید
