# راهنمای کامل استقرار روی هاست اشتراکی (بدون Node.js App)

این راهنما برای هاست‌های اشتراکی که **Setup Node.js App** ندارند طراحی شده است.

## روش کار

از PHP به عنوان proxy استفاده می‌کنیم:
1. فایل‌های استاتیک (HTML, CSS, JS) مستقیماً از `public/` serve می‌شوند
2. درخواست‌های API (`/api/*`) به Node.js server که در background اجرا می‌شود، proxy می‌شوند

## مراحل نصب

### مرحله 1: Build گرفتن

در لوکال:
```bash
npm run build
```

### مرحله 2: آپلود فایل‌ها

از File Manager در cPanel، این فایل‌ها را آپلود کنید:

```
doulati-ads.khabarint.ir/
├── index.js          (از dist/)
├── package.json      (از dist/)
├── index.php         (فایل جدید)
├── proxy.php         (فایل جدید)
├── .htaccess         (فایل جدید)
├── start-node.sh     (فایل جدید)
├── stop-node.sh      (فایل جدید)
├── .env              (متغیرهای محیطی)
└── public/          (از dist/public/)
    ├── index.html
    └── assets/
```

**⚠️ مهم**: 
- `index.html` باید **فقط** در `public/` باشد
- اگر `index.html` در root هست، آن را **حذف** کنید

### مرحله 3: نصب Dependencies

از Terminal در cPanel:
```bash
cd /home/khabargr/doulati-ads.khabarint.ir
npm install --production --legacy-peer-deps
```

### مرحله 4: تنظیم .env

فایل `.env` را ایجاد کنید:
```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://username:password@localhost:3306/database_name
JWT_SECRET=یک-رشته-تصادفی-امن-حداقل-32-کاراکتر
VITE_APP_TITLE=مدیر آگهی خبر
```

### مرحله 5: شروع Node.js Server

**گزینه A: از طریق Terminal (اگر دسترسی دارید)**

```bash
cd /home/khabargr/doulati-ads.khabarint.ir
chmod +x start-node.sh
./start-node.sh
```

**گزینه B: از طریق Cron Job (توصیه می‌شود)**

1. در cPanel به **Cron Jobs** بروید
2. یک Cron Job ایجاد کنید:

**Common Settings**: `@reboot` (یک بار در startup)

**Command**:
```bash
cd /home/khabargr/doulati-ads.khabarint.ir && /usr/bin/node index.js > node.log 2>&1 &
```

یا اگر می‌خواهید هر 5 دقیقه بررسی شود که server در حال اجرا است:

**Minute**: `*/5`

**Command**:
```bash
cd /home/khabargr/doulati-ads.khabarint.ir && pgrep -f "node index.js" > /dev/null || /usr/bin/node index.js > node.log 2>&1 &
```

**گزینه C: خودکار (از طریق proxy.php)**

فایل `proxy.php` به صورت خودکار Node.js را شروع می‌کند (اما ممکن است کند باشد).

### مرحله 6: تنظیم Permissions

از Terminal:
```bash
chmod 755 start-node.sh
chmod 755 stop-node.sh
chmod 644 index.js
chmod 644 .env
chmod 644 .htaccess
```

### مرحله 7: تست

1. به آدرس سایت بروید: `https://doulati-ads.khabarint.ir`
2. باید صفحه Login را ببینید
3. تست Health Check: `https://doulati-ads.khabarint.ir/api/health`
   - باید JSON ببینید: `{"status":"ok",...}`

## ساختار فایل‌ها

```
/home/khabargr/doulati-ads.khabarint.ir/
├── index.js          ← سرور Node.js
├── index.php         ← فایل اصلی PHP (serve static files)
├── proxy.php         ← PHP proxy برای API calls
├── .htaccess         ← Apache config
├── package.json
├── node_modules/
├── .env
├── start-node.sh
├── stop-node.sh
└── public/          ← فایل‌های استاتیک
    ├── index.html
    └── assets/
```

## نحوه کار

1. **درخواست‌های عادی** (مثل `/`, `/login`):
   - `.htaccess` → `index.php`
   - `index.php` → فایل از `public/` یا `index.html` برای SPA routing

2. **درخواست‌های API** (مثل `/api/trpc/auth.login`):
   - `.htaccess` → `proxy.php`
   - `proxy.php` → Node.js server (در `127.0.0.1:3000`)
   - Node.js → پاسخ JSON

## مشکلات و راه‌حل‌ها

### مشکل 1: Node.js پیدا نمی‌شود

**بررسی**:
```bash
which node
/usr/bin/node --version
```

**راه‌حل**: مسیر Node.js را در `proxy.php` و `start-node.sh` بررسی کنید.

### مشکل 2: Port در حال استفاده است

**راه‌حل**: در `.env`، `PORT` را تغییر دهید:
```env
PORT=3001
```

### مشکل 3: Permission denied

**راه‌حل**:
```bash
chmod +x start-node.sh stop-node.sh
chmod 644 index.js
```

### مشکل 4: Node.js server متوقف می‌شود

**راه‌حل**: از Cron Job استفاده کنید (گزینه B در مرحله 5)

### مشکل 5: `index.html` در root است

**راه‌حل**: 
1. `index.html` را از root **حذف** کنید
2. مطمئن شوید که فقط در `public/` است

## نگهداری

### بررسی وضعیت Server:
```bash
ps aux | grep "node index.js"
```

### مشاهده Logs:
```bash
tail -f node.log
```

### Restart Server:
```bash
./stop-node.sh
./start-node.sh
```

### بررسی Port:
```bash
netstat -tulpn | grep 3000
```

## نکات مهم

1. ⚠️ Node.js باید در background اجرا شود (با `&` در انتهای دستور)
2. ⚠️ از Cron Job استفاده کنید تا server بعد از restart سرور دوباره شروع شود
3. ⚠️ `index.html` باید فقط در `public/` باشد
4. ⚠️ فایل `.env` را محافظت کنید (در `.htaccess` block شده)

## محدودیت‌ها

- ممکن است Node.js نصب نباشد (با پشتیبانی تماس بگیرید)
- ممکن است Process timeout داشته باشد
- ممکن است Memory limit داشته باشد
- ممکن است بعد از مدتی server متوقف شود (از Cron Job استفاده کنید)

## توصیه

اگر امکان دارد:
- از هاستی استفاده کنید که Node.js را native پشتیبانی می‌کند
- یا VPS بگیرید که کنترل کامل دارید






