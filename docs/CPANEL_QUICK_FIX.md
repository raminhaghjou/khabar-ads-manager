# راهنمای سریع حل مشکل 404 در cPanel

## مشکل: `/api/trpc` خطای 404 می‌دهد

این یعنی سرور Node.js درست اجرا نشده یا route کار نمی‌کند.

## راه‌حل سریع (گام به گام)

### گام 1: بررسی ساختار فایل‌ها

از File Manager در cPanel، مطمئن شوید که ساختار این است:

```
doulati-ads.khabarint.ir/
├── index.js          ← باید اینجا باشد
├── package.json      ← باید اینجا باشد
└── public/          ← پوشه public
    ├── index.html   ← نه در root!
    └── assets/
```

**⚠️ مهم**: `index.html` باید **داخل** `public/` باشد، نه در root!

### گام 2: نصب Dependencies

از Terminal در cPanel:

```bash
cd /home/khabargr/doulati-ads.khabarint.ir
npm install --production --legacy-peer-deps
```

یا اگر Terminal ندارید:
1. در File Manager، فایل `package.json` را باز کنید
2. محتوای آن را کپی کنید
3. در Terminal cPanel، دستور بالا را اجرا کنید

### گام 3: تنظیم Node.js App

1. در cPanel، به **Setup Node.js App** بروید
2. اگر اپلیکیشن ندارید، **Create Application** بزنید
3. تنظیمات:
   - **Node.js version**: `20.19.x` یا `22.12.x`
   - **Application mode**: `Production`
   - **Application root**: `/home/khabargr/doulati-ads.khabarint.ir`
   - **Application URL**: `doulati-ads.khabarint.ir`
   - **Application startup file**: `index.js` ⚠️
   - **Application entry point**: `index.js` ⚠️

### گام 4: Environment Variables

در **Setup Node.js App**، روی اپلیکیشن کلیک کنید و **Environment Variables** را باز کنید:

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://username:password@localhost:3306/database_name
JWT_SECRET=یک-رشته-تصادفی-امن
VITE_APP_TITLE=مدیر آگهی خبر
```

**نکته**: `DATABASE_URL` را از اطلاعات MySQL Database در cPanel بگیرید.

### گام 5: Start/Restart

1. در **Setup Node.js App**، روی اپلیکیشن کلیک کنید
2. اگر **Stopped** است، روی **Start** کلیک کنید
3. اگر **Running** است، روی **Restart** کلیک کنید

### گام 6: بررسی Logs

1. در **Setup Node.js App**، روی اپلیکیشن کلیک کنید
2. به تب **Logs** بروید
3. خطاها را بررسی کنید

اگر خطایی دیدید:
- `Cannot find module`: dependencies نصب نشده → گام 2 را دوباره انجام دهید
- `ENOENT`: مسیر اشتباه است → گام 1 را بررسی کنید
- `EADDRINUSE`: پورت در حال استفاده است → Port را در Environment Variables تغییر دهید

### گام 7: تست

1. به آدرس سایت بروید
2. Console مرورگر را باز کنید (F12)
3. به Network tab بروید
4. سعی کنید Login کنید
5. درخواست `/api/trpc/auth.login` را بررسی کنید:
   - اگر **Status 200** → مشکل حل شد! ✅
   - اگر **Status 404** → به گام 8 بروید

### گام 8: بررسی مسیر public

از Terminal:

```bash
cd /home/khabargr/doulati-ads.khabarint.ir
ls -la
# باید public/ را ببینید

ls -la public/
# باید index.html را ببینید
```

اگر `public/` وجود ندارد یا خالی است:
1. Build جدید بگیرید: `npm run build`
2. فایل‌های `dist/public/` را به `public/` کپی کنید

### گام 9: تست مستقیم API

در مرورگر، این آدرس را باز کنید:
```
https://doulati-ads.khabarint.ir/api/health
```

باید این را ببینید:
```json
{"status":"ok","timestamp":"..."}
```

اگر 404 داد → سرور Node.js اجرا نشده یا route کار نمی‌کند.

## مشکلات رایج

### مشکل 1: `index.html` در root است (نه در public/)

**راه‌حل**:
1. `index.html` را از root حذف کنید
2. مطمئن شوید که `index.html` فقط در `public/` است

### مشکل 2: سرور Node.js اجرا نمی‌شود

**راه‌حل**:
1. Logs را بررسی کنید
2. مطمئن شوید که `index.js` در root است
3. Application startup file = `index.js`

### مشکل 3: Dependencies نصب نشده

**راه‌حل**:
```bash
cd /home/khabargr/doulati-ads.khabarint.ir
npm install --production --legacy-peer-deps
```

### مشکل 4: Port در حال استفاده است

**راه‌حل**:
1. در Environment Variables، `PORT` را به عدد دیگری تغییر دهید (مثلاً 3001)
2. اپلیکیشن را Restart کنید

## چک‌لیست نهایی

قبل از تست، مطمئن شوید:

- [ ] `index.js` در root دایرکتوری است
- [ ] `public/` در کنار `index.js` است
- [ ] `index.html` **فقط** در `public/` است (نه در root)
- [ ] `node_modules/` وجود دارد
- [ ] در cPanel، Application startup file = `index.js`
- [ ] سرور Node.js **Running** است
- [ ] Environment Variables تنظیم شده‌اند
- [ ] `/api/health` کار می‌کند

## اگر هنوز مشکل دارید

1. Screenshot از:
   - Setup Node.js App (تنظیمات)
   - File Manager (ساختار فایل‌ها)
   - Logs (خطاها)
   - Browser Console (خطاها)

2. این اطلاعات را ارسال کنید:
   - Application root path
   - Node.js version
   - Port number
   - خطای دقیق از Logs






