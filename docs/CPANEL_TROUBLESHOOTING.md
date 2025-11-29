# راهنمای عیب‌یابی cPanel

## مشکل: خطای 404 برای `/api/trpc`

اگر خطای `Failed to load resource: the server responded with a status of 404` برای `/api/trpc` می‌گیرید، این راهنما را دنبال کنید.

## بررسی‌های اولیه

### 1. بررسی اینکه سرور Node.js اجرا شده است

در cPanel:
1. به بخش **Setup Node.js App** بروید
2. اپلیکیشن خود را پیدا کنید
3. مطمئن شوید که وضعیت آن **Running** است (نه Stopped)
4. اگر Stopped است، روی **Start** کلیک کنید

### 2. بررسی Logs

در cPanel:
1. در بخش **Setup Node.js App**، روی اپلیکیشن خود کلیک کنید
2. به تب **Logs** بروید
3. خطاها را بررسی کنید

خطاهای رایج:
- `Cannot find module`: dependencies نصب نشده
- `EADDRINUSE`: پورت در حال استفاده است
- `ENOENT`: فایل یا مسیر پیدا نشد

### 3. بررسی ساختار فایل‌ها

ساختار باید این باشد:
```
/home/username/nodeapps/your-app/
├── index.js          (32 KB - سرور Express)
├── package.json      (dependencies)
├── node_modules/    (پس از npm install)
└── public/          (پوشه فایل‌های استاتیک)
    ├── index.html
    └── assets/
        ├── index-xxx.js
        └── index-xxx.css
```

**مهم**: 
- `index.js` باید در **root** دایرکتوری باشد
- `public/` باید در **کنار** `index.js` باشد
- `index.html` باید **داخل** `public/` باشد (نه در root)

### 4. بررسی Application Startup File

در cPanel:
1. در **Setup Node.js App**، روی اپلیکیشن کلیک کنید
2. مطمئن شوید که:
   - **Application startup file**: `index.js`
   - **Application entry point**: `index.js`
   - **Application root**: مسیر دایرکتوری که `index.js` در آن است

### 5. بررسی Environment Variables

مطمئن شوید که این متغیرها تنظیم شده‌اند:
```env
NODE_ENV=production
DATABASE_URL=mysql://user:pass@localhost:3306/dbname
JWT_SECRET=your-secret-key
```

### 6. نصب Dependencies

از Terminal در cPanel یا SSH:
```bash
cd /home/username/nodeapps/your-app/
npm install --production --legacy-peer-deps
```

## راه‌حل‌های خاص

### راه‌حل 1: Restart اپلیکیشن

1. در **Setup Node.js App**، روی **Stop** کلیک کنید
2. چند ثانیه صبر کنید
3. روی **Start** کلیک کنید

### راه‌حل 2: بررسی مسیر public

از Terminal:
```bash
cd /home/username/nodeapps/your-app/
ls -la
# باید public/ را ببینید

ls -la public/
# باید index.html و assets/ را ببینید
```

اگر `public/` وجود ندارد:
1. مطمئن شوید که build درست انجام شده
2. فایل‌های `dist/public/` را به `public/` کپی کنید

### راه‌حل 3: بررسی اینکه سرور درست اجرا می‌شود

از Terminal:
```bash
cd /home/username/nodeapps/your-app/
node index.js
```

اگر خطا داد، مشکل را بررسی کنید.

### راه‌حل 4: تست مستقیم API

از Terminal یا Browser:
```bash
curl http://localhost:PORT/api/trpc/system.health
```

یا در مرورگر:
```
https://your-domain.com/api/trpc/system.health
```

اگر 404 داد، یعنی route درست کار نمی‌کند.

### راه‌حل 5: بررسی Port

در cPanel:
1. در **Setup Node.js App**، Port را بررسی کنید
2. مطمئن شوید که Port در Environment Variables تنظیم شده

### راه‌حل 6: بررسی Cookie Parser

مطمئن شوید که `cookie-parser` نصب شده:
```bash
npm list cookie-parser
```

اگر نصب نشده:
```bash
npm install cookie-parser --save --legacy-peer-deps
```

## بررسی از طریق Browser Console

1. **Network Tab** را باز کنید
2. به صفحه Login بروید
3. Username و Password را وارد کنید
4. روی **ورود** کلیک کنید
5. در Network Tab، درخواست `/api/trpc/auth.login` را بررسی کنید:
   - **Status**: باید 200 باشد (نه 404)
   - **Response**: باید JSON باشد (نه HTML)
   - **Request URL**: باید کامل باشد

اگر Status 404 است:
- سرور Node.js اجرا نشده
- یا route `/api/trpc` درست تنظیم نشده

اگر Response HTML است (با `<!DOCTYPE` شروع می‌شود):
- Static files route همه چیز را catch کرده
- یا سرور Express درست کار نمی‌کند

## بررسی از طریق Terminal

### بررسی اینکه سرور در حال اجرا است:
```bash
ps aux | grep node
```

### بررسی Port:
```bash
netstat -tulpn | grep node
```

### بررسی Logs:
```bash
tail -f /home/username/nodeapps/your-app/logs/error.log
```

## ساختار صحیح فایل‌ها در cPanel

```
/home/username/nodeapps/your-app/
├── index.js              ← سرور Express (باید اینجا باشد)
├── package.json          ← dependencies
├── node_modules/        ← پس از npm install
└── public/              ← فایل‌های استاتیک
    ├── index.html       ← صفحه اصلی (نه در root!)
    └── assets/
        ├── index-xxx.js
        └── index-xxx.css
```

## چک‌لیست نهایی

- [ ] سرور Node.js در cPanel **Running** است
- [ ] `index.js` در root دایرکتوری است
- [ ] پوشه `public/` در کنار `index.js` است
- [ ] `index.html` داخل `public/` است
- [ ] `node_modules/` وجود دارد (پس از npm install)
- [ ] Environment Variables تنظیم شده‌اند
- [ ] Application startup file = `index.js`
- [ ] Port درست تنظیم شده
- [ ] Logs خطایی نشان نمی‌دهند

## تماس با پشتیبانی

اگر همه چیز را بررسی کردید و هنوز مشکل دارید:
1. Screenshot از Setup Node.js App بگیرید
2. Logs را کپی کنید
3. ساختار فایل‌ها را نشان دهید
4. خطای دقیق Console را ارسال کنید






