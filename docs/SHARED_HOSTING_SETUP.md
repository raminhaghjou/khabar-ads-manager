# راهنمای استقرار روی هاست اشتراکی بدون Node.js App

اگر cPanel شما **Setup Node.js App** ندارد، از این راهنما استفاده کنید.

## روش 1: استفاده از PHP Proxy (توصیه می‌شود)

این روش از PHP برای proxy کردن درخواست‌ها به Node.js استفاده می‌کند.

### مراحل:

#### 1. آپلود فایل‌ها

فایل‌های زیر را آپلود کنید:
- `index.js` (سرور Node.js)
- `package.json`
- پوشه `public/` (فایل‌های استاتیک)
- `proxy.php` (فایل proxy)
- `.htaccess` (تنظیمات Apache)
- `.env` (متغیرهای محیطی)

#### 2. نصب Dependencies

از Terminal در cPanel یا SSH:
```bash
cd /home/username/public_html/your-domain
npm install --production --legacy-peer-deps
```

#### 3. تنظیم .env

فایل `.env` را ایجاد کنید:
```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://user:pass@localhost:3306/dbname
JWT_SECRET=your-secret-key
VITE_APP_TITLE=مدیر آگهی خبر
```

#### 4. شروع Node.js Server

**روش A: از طریق Terminal (اگر دسترسی دارید)**
```bash
cd /home/username/public_html/your-domain
chmod +x start-node.sh
./start-node.sh
```

**روش B: از طریق Cron Job**
1. در cPanel به **Cron Jobs** بروید
2. یک Cron Job ایجاد کنید:
   - **Minute**: `*/5` (هر 5 دقیقه)
   - **Command**: 
   ```bash
   cd /home/username/public_html/your-domain && /usr/bin/node index.js > /dev/null 2>&1 &
   ```

**روش C: از طریق PHP (خودکار)**
فایل `proxy.php` به صورت خودکار Node.js را شروع می‌کند.

#### 5. تست

1. به آدرس سایت بروید
2. باید صفحه Login را ببینید
3. `/api/health` را تست کنید

## روش 2: استفاده از PM2 (اگر دسترسی SSH دارید)

### نصب PM2:
```bash
npm install -g pm2
```

### شروع با PM2:
```bash
cd /home/username/public_html/your-domain
pm2 start index.js --name khabar-ads
pm2 save
pm2 startup
```

## روش 3: استفاده از Forever

### نصب Forever:
```bash
npm install -g forever
```

### شروع با Forever:
```bash
cd /home/username/public_html/your-domain
forever start index.js
```

## ساختار فایل‌ها

```
/home/username/public_html/your-domain/
├── index.js          (سرور Node.js)
├── package.json
├── node_modules/
├── proxy.php         (PHP proxy)
├── .htaccess         (Apache config)
├── .env              (Environment variables)
├── start-node.sh     (Script شروع)
├── stop-node.sh      (Script توقف)
└── public/          (فایل‌های استاتیک)
    ├── index.html
    └── assets/
```

## تنظیمات .htaccess

فایل `.htaccess` باید:
- درخواست‌های `/api/*` را به `proxy.php` redirect کند
- بقیه درخواست‌ها را به `index.html` redirect کند (SPA routing)

## مشکلات رایج

### مشکل 1: Node.js پیدا نمی‌شود

**راه‌حل**: مسیر Node.js را در `proxy.php` یا `start-node.sh` بررسی کنید.

از Terminal:
```bash
which node
# یا
/usr/bin/node --version
```

### مشکل 2: Port در حال استفاده است

**راه‌حل**: در `.env`، `PORT` را به عدد دیگری تغییر دهید:
```env
PORT=3001
```

### مشکل 3: Permission denied

**راه‌حل**:
```bash
chmod +x start-node.sh
chmod +x stop-node.sh
chmod +x index.js
```

### مشکل 4: Node.js server متوقف می‌شود

**راه‌حل**: از PM2 یا Forever استفاده کنید، یا یک Cron Job برای restart تنظیم کنید.

## نگهداری

### بررسی وضعیت Server:
```bash
ps aux | grep node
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

## نکات امنیتی

1. ✅ فایل `.env` را در `.htaccess` block کنید
2. ✅ فایل‌های `.log` را block کنید
3. ✅ از رمزهای عبور قوی استفاده کنید
4. ✅ Node.js را فقط روی `127.0.0.1` اجرا کنید (نه روی public IP)

## محدودیت‌های هاست اشتراکی

- ممکن است Node.js نصب نباشد
- ممکن است دسترسی به Port محدود باشد
- ممکن است Process timeout داشته باشد
- ممکن است Memory limit داشته باشد

## توصیه

اگر امکان دارد، از هاستی استفاده کنید که:
- Node.js را به صورت native پشتیبانی می‌کند
- یا VPS بگیرید که کنترل کامل دارید






