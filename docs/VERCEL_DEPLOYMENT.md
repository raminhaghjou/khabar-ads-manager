# 🚀 راهنمای دیپلوی روی Vercel

این راهنما به شما کمک می‌کند پروژه **مدیر آگهی خبر** را روی **Vercel** دیپلوی کنید.

---

## ⚠️ نکته مهم

**Vercel** برای **Frontend (Static Files)** بهینه است. برای **Backend (Node.js + Express)** توصیه می‌شود از **Railway** یا **Render** استفاده کنید.

### معماری پیشنهادی:
- 🎨 **Frontend**: Vercel (این راهنما)
- 🔧 **Backend**: Railway/Render ([راهنمای Supabase](SUPABASE_DEPLOYMENT.md))
- 🗄️ **Database**: Supabase PostgreSQL

---

## 📋 پیش‌نیازها

1. حساب کاربری [Vercel](https://vercel.com)
2. پروژه در GitHub
3. دیتابیس (Supabase یا MySQL)
4. Backend در حال اجرا (Railway/Render)

---

## 🌐 مرحله 1: دیپلوی Frontend روی Vercel

### 1. اتصال به GitHub

1. به [Vercel Dashboard](https://vercel.com/dashboard) بروید
2. **Add New** → **Project** کلیک کنید
3. مخزن GitHub را انتخاب کنید (`khabar-ads-management`)
4. **Import** کلیک کنید

### 2. تنظیمات Build

Vercel به صورت خودکار از `vercel.json` استفاده می‌کند، اما اگر لازم بود:

**Framework Preset**: `Other`

**Build Command**:
```bash
npm install --legacy-peer-deps && npm run build
```

**Output Directory**:
```
dist/public
```

**Install Command**:
```bash
npm install --legacy-peer-deps
```

### 3. Environment Variables

در تنظیمات Vercel، این متغیرها را **اضافه نکنید** (frontend static است):

❌ DATABASE_URL  
❌ JWT_SECRET

فقط اگر از Vite environment variables استفاده می‌کنید:

✅ `VITE_API_URL` - آدرس Backend شما (مثلاً `https://your-api.railway.app`)

### 4. دیپلوی

روی **Deploy** کلیک کنید. Vercel به صورت خودکار:
- Dependencies را نصب می‌کند
- Frontend را build می‌کند
- Static files را serve می‌کند

✅ بعد از چند دقیقه، frontend شما در دسترس خواهد بود!

---

## 🔧 مرحله 2: دیپلوی Backend روی Railway

### چرا Railway؟
- ✅ پشتیبانی کامل از Node.js + Express
- ✅ دیپلوی آسان
- ✅ رایگان تا 500 ساعت ماهانه
- ✅ Auto-deploy با Git

### مراحل:

#### 1. ساخت پروژه Railway

1. به [Railway.app](https://railway.app) بروید
2. **Login with GitHub**
3. **New Project** → **Deploy from GitHub repo**
4. مخزن را انتخاب کنید

#### 2. تنظیم Environment Variables

```env
NODE_ENV=production
PORT=3000
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres
JWT_SECRET=your-random-32-character-secret
```

#### 3. تنظیم Commands

**Build Command**:
```bash
npm install --legacy-peer-deps && npm run build
```

**Start Command**:
```bash
npm start
```

#### 4. دیپلوی

Railway به صورت خودکار build و deploy می‌کند.

✅ شما یک URL دریافت می‌کنید مثل:
```
https://khabar-ads.up.railway.app
```

این URL را به عنوان `VITE_API_URL` در Vercel تنظیم کنید.

---

## 🔗 مرحله 3: اتصال Frontend به Backend

### 1. به‌روزرسانی API URL در کد

اگر API URL را hardcode کرده‌اید، آن را به environment variable تبدیل کنید:

```typescript
// client/src/lib/api.ts
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
});
```

### 2. تنظیم Environment Variable در Vercel

1. Vercel Dashboard → **Settings** → **Environment Variables**
2. اضافه کنید:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend.railway.app`
   - **Environment**: Production, Preview, Development

### 3. Redeploy

بعد از تغییر environment variables، Vercel را redeploy کنید:

```bash
# یا از Dashboard Vercel
Deployments → ... → Redeploy
```

---

## 🔒 مرحله 4: تنظیمات CORS

Backend شما باید CORS را برای Vercel domain اجازه دهد.

در `server/_core/index.ts`:

```typescript
import cors from 'cors';

app.use(cors({
  origin: [
    'http://localhost:5173',           // Local dev
    'https://your-app.vercel.app',      // Vercel production
    'https://*.vercel.app'              // Vercel previews
  ],
  credentials: true
}));
```

نصب `cors`:
```bash
npm install cors
npm install --save-dev @types/cors
```

---

## 📊 مرحله 5: بررسی و تست

### تست Frontend (Vercel)

بروید به: `https://your-app.vercel.app`

### تست Backend (Railway)

```bash
curl https://your-backend.railway.app/api/health
```

باید جواب دهد:
```json
{"status":"ok","timestamp":"2025-11-29T..."}
```

### تست اتصال

1. باز کردن frontend در مرورگر
2. باز کردن Console (F12)
3. تلاش برای لاگین
4. بررسی Network tab برای API calls

---

## 🐛 Troubleshooting

### مشکل 1: Cannot find module

**راه‌حل**:
```bash
# در Vercel Build Settings
Install Command: npm install --legacy-peer-deps
Build Command: npm install --legacy-peer-deps && npm run build
```

### مشکل 2: CORS Error

**راه‌حل**:
- CORS را در backend تنظیم کنید (بخش 4)
- Domain Vercel را به `origin` اضافه کنید

### مشکل 3: 404 Not Found

**راه‌حل**:
- `vercel.json` را بررسی کنید
- مطمئن شوید `outputDirectory` درست است (`dist/public`)

### مشکل 4: Environment Variables

**راه‌حل**:
- فقط متغیرهای `VITE_*` در frontend استفاده کنید
- متغیرهای backend را در Railway تنظیم کنید

---

## 📚 منابع

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [راهنمای دیپلوی Supabase](SUPABASE_DEPLOYMENT.md)

---

## ✅ Checklist

- [ ] Frontend روی Vercel deploy شد
- [ ] Backend روی Railway deploy شد
- [ ] دیتابیس Supabase راه‌اندازی شد
- [ ] Environment variables تنظیم شدند
- [ ] CORS در backend فعال شد
- [ ] Frontend به backend متصل شد
- [ ] لاگین کار می‌کند
- [ ] API calls موفق هستند

---

## 🎉 تمام!

**Architecture شما**:
```
┌─────────────┐
│   Vercel    │ ← Frontend (React)
│  (Static)   │
└─────────────┘
       ↓ API Calls
┌─────────────┐
│   Railway   │ ← Backend (Node.js + Express)
│  (Server)   │
└─────────────┘
       ↓ Database Queries
┌─────────────┐
│  Supabase   │ ← Database (PostgreSQL)
│ (Database)  │
└─────────────┘
```

✅ **مقیاس‌پذیر، سریع، و رایگان!**

