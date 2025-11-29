# 🚀 راهنمای کامل Deploy پروژه Node.js/React روی سرور

این راهنما برای deploy کردن پروژه اصلی Node.js با React frontend است.

## 📋 فایل‌ها و فولدرهای مورد نیاز

### ✅ فایل‌های اصلی که باید روی سرور آپلود شوند:

```
📁 روت سرور (مثلاً /home/khabar1/domains/doulati.tourismpaper.ir/)
│
├── 📁 dist/                          # ✅ حتماً آپلود
│   ├── index.js                     # Backend build شده
│   └── 📁 public/                   # Frontend build شده
│       ├── index.html
│       ├── logo.png
│       └── 📁 assets/
│           ├── index-BlZZYhWE.js
│           └── index-qtT1AQBU.css
│
├── 📄 package.json                  # ✅ حتماً آپلود
├── 📄 package-lock.json             # ✅ حتماً آپلود
├── 📄 .env                          # ✅ حتماً ایجاد کنید
│
├── 📁 node_modules/                 # ⚠️ اختیاری (بهتر npm install بزنید)
│
└── 📁 database/                     # ✅ برای import دیتابیس
    └── schema.sql
```

---

## 🔧 مراحل Deploy

### مرحله 1: آپلود فایل‌ها

#### روش 1: استفاده از File Manager در cPanel

1. وارد cPanel شوید
2. به **File Manager** بروید
3. به مسیر `/home/khabar1/domains/doulati.tourismpaper.ir/` بروید
4. فایل‌های زیر را آپلود کنید:

**فایل‌های ضروری:**
```bash
✅ dist/                  # کل فولدر
✅ package.json
✅ package-lock.json
```

#### روش 2: استفاده از FTP/SFTP

از FileZilla یا WinSCP استفاده کنید و همین فایل‌ها را آپلود کنید.

---

### مرحله 2: ایجاد فایل `.env`

در cPanel → **File Manager** یا از طریق SSH، فایل `.env` را در روت پروژه ایجاد کنید:

```env
# Database
DATABASE_URL=mysql://username:password@localhost:3306/database_name

# JWT Secret (برای احراز هویت)
JWT_SECRET=your-very-secret-key-here-change-this

# Node Environment
NODE_ENV=production

# Port (اختیاری)
PORT=3000
```

**نکات مهم:**
- `DATABASE_URL` را با اطلاعات دیتابیس MySQL خود جایگزین کنید
- `JWT_SECRET` را به یک رشته تصادفی و امن تغییر دهید (حداقل 32 کاراکتر)
- برای تولید `JWT_SECRET` می‌توانید از این دستور استفاده کنید:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

---

### مرحله 3: نصب Dependencies

از طریق **SSH** به سرور متصل شوید:

```bash
# ورود به SSH
ssh khabar1@srv8140232258.srv.cloudeo.cloud

# رفتن به دایرکتوری پروژه
cd /home/khabar1/domains/doulati.tourismpaper.ir

# نصب dependencies
npm install --production
```

**نکته:** اگر `npm` ندارید، ابتدا Node.js را نصب کنید:

```bash
# بررسی نسخه Node.js
node -v
npm -v

# اگر نصب نبود، از طریق nvm نصب کنید:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 18
nvm use 18
```

---

### مرحله 4: Import دیتابیس

#### 4.1. ایجاد دیتابیس در cPanel

1. در cPanel → **MySQL Databases**
2. یک دیتابیس جدید بسازید (مثلاً `khabar1_ads`)
3. یک کاربر برای دیتابیس بسازید
4. کاربر را به دیتابیس اختصاص دهید با **All Privileges**

#### 4.2. Import Schema

در cPanel → **phpMyAdmin**:

1. دیتابیس `khabar1_ads` را انتخاب کنید
2. به تب **Import** بروید
3. فایل `database/schema.sql` را آپلود و import کنید

یا از طریق SSH:

```bash
mysql -u username -p database_name < database/schema.sql
```

این SQL شامل:
- ساخت جداول
- ایجاد کاربر ادمین پیش‌فرض:
  - نام کاربری: `admin`
  - رمز عبور: `admin123`

---

### مرحله 5: اجرای Node.js Server

#### روش 1: اجرای مستقیم (برای تست)

```bash
cd /home/khabar1/domains/doulati.tourismpaper.ir
node dist/index.js
```

باید ببینید:
```
Server running on http://localhost:3000/
```

برای خروج: `Ctrl+C`

#### روش 2: اجرا در Background با `nohup`

```bash
nohup node dist/index.js > node.log 2>&1 &
```

برای بررسی log:
```bash
tail -f node.log
```

#### روش 3: استفاده از PM2 (پیشنهادی)

PM2 یک process manager حرفه‌ای است:

```bash
# نصب PM2
npm install -g pm2

# اجرای سرور
cd /home/khabar1/domains/doulati.tourismpaper.ir
pm2 start dist/index.js --name khabar-ads

# بررسی وضعیت
pm2 status

# بررسی logs
pm2 logs khabar-ads

# اجرای خودکار بعد از ریستارت
pm2 startup
pm2 save

# دستورات مفید
pm2 stop khabar-ads      # متوقف کردن
pm2 restart khabar-ads   # ریستارت
pm2 delete khabar-ads    # حذف
```

---

### مرحله 6: تنظیم Proxy (برای دسترسی از خارج)

چون Node.js روی port 3000 اجرا می‌شود، باید یک proxy تنظیم کنید.

#### گزینه 1: استفاده از Apache Proxy (اگر مجوز دارید)

در cPanel → **MultiPHP Manager** یا از طریق `.htaccess`:

فایل `public_html/.htaccess` را ایجاد کنید:

```apache
RewriteEngine On

# Proxy API requests to Node.js
RewriteCond %{REQUEST_URI} ^/api
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]

# Proxy all other requests
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
```

**نکته:** برای این روش، `mod_proxy` باید فعال باشد. اگر خطا گرفتید، از روش بعدی استفاده کنید.

#### گزینه 2: استفاده از PHP Proxy

فایل `public_html/index.php` را ایجاد کنید:

```php
<?php
$nodeHost = 'localhost';
$nodePort = 3000;

// Get request details
$requestUri = $_SERVER['REQUEST_URI'];
$requestMethod = $_SERVER['REQUEST_METHOD'];

// Build Node.js URL
$nodeUrl = "http://$nodeHost:$nodePort$requestUri";

// Initialize cURL
$ch = curl_init($nodeUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $requestMethod);

// Forward headers
$headers = [];
foreach (getallheaders() as $name => $value) {
    if (strtolower($name) !== 'host') {
        $headers[] = "$name: $value";
    }
}
curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

// Forward request body for POST/PUT
if (in_array($requestMethod, ['POST', 'PUT', 'PATCH'])) {
    $body = file_get_contents('php://input');
    curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
}

// Forward cookies
if (!empty($_COOKIE)) {
    $cookies = [];
    foreach ($_COOKIE as $name => $value) {
        $cookies[] = "$name=$value";
    }
    curl_setopt($ch, CURLOPT_COOKIE, implode('; ', $cookies));
}

// Execute request
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

// Forward response headers
$headerSize = curl_getinfo($ch, CURLINFO_HEADER_SIZE);
curl_setopt($ch, CURLOPT_HEADER, true);
$fullResponse = curl_exec($ch);
$headers = substr($fullResponse, 0, $headerSize);

foreach (explode("\r\n", $headers) as $header) {
    if (strpos($header, ':') !== false) {
        header($header, false);
    }
}

curl_close($ch);

// Send response
http_response_code($httpCode);
echo $response;
```

فایل `public_html/.htaccess`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.php [L]
```

---

## 🧪 تست و بررسی

### 1. بررسی اجرای Node.js

```bash
# بررسی process
ps aux | grep node

# بررسی port
netstat -tuln | grep 3000

# بررسی log
tail -f node.log
# یا
pm2 logs khabar-ads
```

### 2. تست از مرورگر

باز کنید: `https://doulati.tourismpaper.ir/`

باید صفحه لاگین نمایش داده شود.

### 3. تست API

```bash
# تست health endpoint
curl http://localhost:3000/api/health

# از خارج
curl https://doulati.tourismpaper.ir/api/health
```

### 4. ورود با اکانت پیش‌فرض

- نام کاربری: `admin`
- رمز عبور: `admin123`

---

## 🐛 عیب‌یابی

### مشکل 1: Node.js اجرا نمی‌شود

```bash
# بررسی خطا
node dist/index.js

# بررسی .env
cat .env

# بررسی دیتابیس
mysql -u username -p -e "SHOW DATABASES;"
```

### مشکل 2: خطای 404 برای API

```bash
# بررسی اینکه Node.js در حال اجرا است
ps aux | grep node

# بررسی log
tail -f node.log
```

### مشکل 3: خطای دیتابیس

```bash
# بررسی connection string
echo $DATABASE_URL

# تست connection
mysql -u username -p database_name -e "SELECT 1;"
```

### مشکل 4: Port در حال استفاده است

```bash
# پیدا کردن process
lsof -i :3000

# کشتن process
kill -9 <PID>

# یا تغییر port در .env
echo "PORT=3001" >> .env
```

---

## 🔒 امنیت

### 1. تغییر رمز عبور ادمین

بعد از اولین ورود، حتماً رمز عبور را تغییر دهید:

1. وارد پنل شوید
2. به **تنظیمات** → **تغییر رمز عبور** بروید
3. رمز جدید را وارد کنید

### 2. محدود کردن دسترسی به فایل‌ها

```bash
# تنظیم permissions
chmod 600 .env
chmod 755 dist/
chmod 644 dist/index.js
```

### 3. فعال کردن HTTPS

در cPanel → **SSL/TLS** → **Let's Encrypt**

---

## 📊 مانیتورینگ

### بررسی مصرف منابع

```bash
# CPU و RAM
top -u khabar1

# دیسک
df -h

# با PM2
pm2 monit
```

### بررسی logs

```bash
# Node.js log
tail -f node.log

# Apache error log
tail -f /home/khabar1/domains/doulati.tourismpaper.ir/logs/error_log

# با PM2
pm2 logs khabar-ads --lines 100
```

---

## 🔄 آپدیت پروژه

برای آپدیت نسخه جدید:

```bash
# 1. Build جدید در لوکال
npm run build

# 2. آپلود dist/ جدید روی سرور

# 3. Restart Node.js
pm2 restart khabar-ads
# یا
pkill -f "node dist/index.js"
nohup node dist/index.js > node.log 2>&1 &
```

---

## 📝 خلاصه دستورات

```bash
# نصب dependencies
npm install --production

# اجرا با PM2
pm2 start dist/index.js --name khabar-ads
pm2 save

# بررسی وضعیت
pm2 status
pm2 logs khabar-ads

# Restart
pm2 restart khabar-ads

# Stop
pm2 stop khabar-ads
```

---

## 💡 نکات مهم

1. ✅ حتماً `.env` را با مقادیر صحیح تنظیم کنید
2. ✅ پس از import دیتابیس، رمز ادمین را تغییر دهید
3. ✅ از PM2 برای مدیریت process استفاده کنید
4. ✅ HTTPS را فعال کنید
5. ✅ به طور منظم از دیتابیس backup بگیرید

---

## 🆘 دریافت کمک

اگر مشکلی داشتید:

1. Log های Node.js را بررسی کنید: `tail -f node.log`
2. Log های Apache را بررسی کنید
3. بررسی کنید که همه فایل‌های ضروری آپلود شده‌اند
4. مطمئن شوید که `.env` صحیح است

---

**موفق باشید! 🚀**



