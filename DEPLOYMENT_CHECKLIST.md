# ✅ چک‌لیست Deploy پروژه Node.js روی سرور

## 📦 فایل‌های لازم برای آپلود

### ✅ فایل‌هایی که باید آپلود شوند:

- [ ] `dist/index.js` (Backend build شده)
- [ ] `dist/public/` (Frontend build شده - کل فولدر)
  - [ ] `dist/public/index.html`
  - [ ] `dist/public/logo.png`
  - [ ] `dist/public/assets/` (همه فایل‌ها)
- [ ] `package.json`
- [ ] `package-lock.json`
- [ ] `database/schema.sql` (برای import دیتابیس)

### ❌ فایل‌هایی که نباید آپلود شوند:

- ❌ `node_modules/` (در سرور با `npm install` نصب کنید)
- ❌ `.env` (در سرور دستی ایجاد کنید)
- ❌ `client/` (فقط فایل‌های build شده لازم است)
- ❌ `server/` (فقط فایل build شده لازم است)
- ❌ `.git/`

---

## 🔧 مراحل Deploy

### 1️⃣ آپلود فایل‌ها

```bash
# مسیر روی سرور:
/home/khabar1/domains/doulati.tourismpaper.ir/

# ساختار فایل‌ها:
├── dist/
│   ├── index.js
│   └── public/
│       ├── index.html
│       ├── logo.png
│       └── assets/
├── package.json
└── package-lock.json
```

- [ ] فایل‌ها آپلود شدند

---

### 2️⃣ ایجاد فایل `.env`

در مسیر `/home/khabar1/domains/doulati.tourismpaper.ir/.env`:

```env
DATABASE_URL=mysql://username:password@localhost:3306/database_name
JWT_SECRET=your-secret-key-here-32-characters-minimum
NODE_ENV=production
PORT=3000
```

**جایگزینی مقادیر:**
- `username` → نام کاربری MySQL
- `password` → رمز عبور MySQL
- `database_name` → نام دیتابیس

- [ ] فایل `.env` ایجاد شد
- [ ] مقادیر صحیح وارد شد

---

### 3️⃣ نصب Node.js و npm

```bash
# بررسی نصب
node -v
npm -v

# اگر نصب نبود:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 18
nvm use 18
```

- [ ] Node.js نصب شد (نسخه 18 یا بالاتر)
- [ ] npm نصب شد

---

### 4️⃣ نصب Dependencies

```bash
cd /home/khabar1/domains/doulati.tourismpaper.ir
npm install --production
```

- [ ] Dependencies نصب شدند

---

### 5️⃣ ایجاد و Import دیتابیس

#### در cPanel:

1. **MySQL Databases** → ایجاد دیتابیس جدید
2. ایجاد کاربر MySQL
3. اختصاص کاربر به دیتابیس با **All Privileges**

#### Import Schema:

**روش 1: phpMyAdmin**
- [ ] وارد phpMyAdmin شدم
- [ ] دیتابیس را انتخاب کردم
- [ ] فایل `database/schema.sql` را import کردم

**روش 2: Command Line**
```bash
mysql -u username -p database_name < database/schema.sql
```

- [ ] Schema import شد
- [ ] جداول ایجاد شدند
- [ ] کاربر پیش‌فرض (admin) ایجاد شد

---

### 6️⃣ اجرای Node.js Server

#### تست اولیه:

```bash
cd /home/khabar1/domains/doulati.tourismpaper.ir
node dist/index.js
```

باید ببینید: `Server running on http://localhost:3000/`

- [ ] Node.js بدون خطا اجرا شد

#### اجرا در Background:

**گزینه 1: با nohup**
```bash
nohup node dist/index.js > node.log 2>&1 &
```

**گزینه 2: با PM2 (پیشنهادی)**
```bash
npm install -g pm2
pm2 start dist/index.js --name khabar-ads
pm2 save
pm2 startup
```

- [ ] Node.js در background اجرا شد
- [ ] Auto-start تنظیم شد (با PM2)

---

### 7️⃣ تنظیم Proxy

#### گزینه 1: PHP Proxy

فایل `public_html/index.php`:

```php
<?php
$ch = curl_init("http://localhost:3000" . $_SERVER['REQUEST_URI']);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
// ... (کد کامل در راهنما)
echo curl_exec($ch);
curl_close($ch);
```

فایل `public_html/.htaccess`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.php [L]
```

- [ ] فایل `index.php` ایجاد شد
- [ ] فایل `.htaccess` ایجاد شد

---

### 8️⃣ تست

#### تست 1: بررسی Node.js

```bash
# بررسی process
ps aux | grep node

# بررسی port
netstat -tuln | grep 3000
```

- [ ] Node.js در حال اجرا است

#### تست 2: تست از مرورگر

```
https://doulati.tourismpaper.ir/
```

- [ ] صفحه لاگین نمایش داده می‌شود
- [ ] فایل‌های CSS و JS بارگذاری می‌شوند

#### تست 3: تست ورود

```
نام کاربری: admin
رمز عبور: admin123
```

- [ ] ورود موفق بود
- [ ] داشبورد نمایش داده می‌شود

#### تست 4: تست API

```bash
curl http://localhost:3000/api/health
```

- [ ] API پاسخ می‌دهد

---

### 9️⃣ امنیت

- [ ] رمز عبور ادمین تغییر کرد
- [ ] `JWT_SECRET` یک مقدار تصادفی و امن است (32+ کاراکتر)
- [ ] HTTPS فعال شد (Let's Encrypt در cPanel)
- [ ] مجوزهای فایل‌ها تنظیم شد:
  ```bash
  chmod 600 .env
  chmod 755 dist/
  ```

---

### 🔟 مانیتورینگ

- [ ] Log ها بررسی شدند:
  ```bash
  tail -f node.log
  # یا
  pm2 logs khabar-ads
  ```
- [ ] خطایی وجود ندارد

---

## 🐛 عیب‌یابی سریع

### خطای "Cannot find module"
```bash
npm install --production
```

### خطای "ECONNREFUSED" (دیتابیس)
- بررسی `DATABASE_URL` در `.env`
- بررسی اینکه MySQL در حال اجرا است

### خطای 404 برای API
- بررسی اینکه Node.js در حال اجرا است: `ps aux | grep node`
- بررسی log: `tail -f node.log`

### خطای "Port 3000 already in use"
```bash
# پیدا کردن process
lsof -i :3000
# کشتن process
kill -9 <PID>
```

---

## 📊 دستورات مفید

```bash
# بررسی وضعیت (با PM2)
pm2 status

# بررسی log
pm2 logs khabar-ads

# Restart
pm2 restart khabar-ads

# Stop
pm2 stop khabar-ads

# مشاهده مصرف منابع
pm2 monit
```

---

## ✅ نتیجه نهایی

اگر همه موارد بالا تیک خوردند:

🎉 **سایت شما با موفقیت Deploy شد!**

دسترسی: `https://doulati.tourismpaper.ir/`

اکانت پیش‌فرض:
- نام کاربری: `admin`
- رمز عبور: `admin123` (حتماً تغییر دهید!)

---

## 📞 نیاز به کمک؟

اگر مشکلی داشتید:

1. ✅ Log های Node.js را بررسی کنید
2. ✅ بررسی کنید که همه فایل‌ها آپلود شده‌اند
3. ✅ `.env` را بررسی کنید
4. ✅ دیتابیس را بررسی کنید

**راهنمای کامل:** `docs/NODE_DEPLOYMENT_GUIDE.md`



