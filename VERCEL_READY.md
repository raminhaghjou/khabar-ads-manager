# ✅ پروژه برای Vercel آماده شد!

## 🎯 تغییرات انجام شده

### 1️⃣ فایل‌های حذف شده

✅ **فایل‌های PHP** (برای shared hosting بودند):
- `check-node.php`
- `proxy.php`
- `server.php`
- `test-static.php`
- `index.php`

✅ **اسکریپت‌های Bash**:
- `start-node.sh`
- `stop-node.sh`

✅ **فایل‌های قدیمی**:
- `database/schema.sql`
- `pnpm-lock.yaml` (تبدیل به npm شد)

### 2️⃣ تنظیمات جدید

✅ **`vercel.json`** - تنظیمات دیپلوی Vercel  
✅ **`.vercelignore`** - فایل‌هایی که نباید upload شوند  
✅ **`docs/VERCEL_DEPLOYMENT.md`** - راهنمای کامل دیپلوی

### 3️⃣ تغییرات `package.json`

✅ حذف `packageManager` (pnpm → npm)  
✅ حذف `pnpm` overrides و patches  
✅ JSON syntax fix

### 4️⃣ Build موفق

✅ `npm run build` بدون خطا اجرا شد  
✅ Frontend در `dist/public/` آماده است

---

## 🚀 حالا چه کار کنم؟

### گزینه 1: دیپلوی کامل (Frontend + Backend)

#### مرحله 1: دیپلوی Backend روی Railway

```bash
# 1. به railway.app بروید
# 2. Login with GitHub
# 3. New Project → Deploy from GitHub
# 4. مخزن را انتخاب کنید
# 5. Environment Variables تنظیم کنید:

NODE_ENV=production
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres
JWT_SECRET=your-random-secret-32-chars

# 6. Deploy کلیک کنید
# 7. URL را کپی کنید (مثلاً https://khabar-ads.up.railway.app)
```

#### مرحله 2: دیپلوی Frontend روی Vercel

```bash
# 1. به vercel.com بروید
# 2. Add New Project
# 3. Import GitHub repo
# 4. تنظیمات:
#    - Build Command: npm install --legacy-peer-deps && npm run build
#    - Output Directory: dist/public
#    - Install Command: npm install --legacy-peer-deps

# 5. Environment Variables (اختیاری):
#    VITE_API_URL=https://khabar-ads.up.railway.app

# 6. Deploy کلیک کنید
```

#### مرحله 3: تنظیم CORS در Backend

در کد backend (`server/_core/index.ts`):

```typescript
import cors from 'cors';

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-app.vercel.app',
    'https://*.vercel.app'
  ],
  credentials: true
}));
```

```bash
npm install cors @types/cors --save
```

---

### گزینه 2: فقط Frontend روی Vercel

اگر Backend را جای دیگری host کرده‌اید:

```bash
# 1. Vercel Dashboard
# 2. Import GitHub repo
# 3. Deploy
```

✅ همین!

---

## 📖 مستندات

| فایل | توضیح |
|------|-------|
| [docs/VERCEL_DEPLOYMENT.md](docs/VERCEL_DEPLOYMENT.md) | راهنمای کامل Vercel |
| [docs/SUPABASE_DEPLOYMENT.md](docs/SUPABASE_DEPLOYMENT.md) | راهنمای Railway + Supabase |
| [QUICKSTART.md](QUICKSTART.md) | شروع سریع محلی |

---

## 🧪 تست محلی

قبل از دیپلوی، تست کنید:

```bash
# Build
npm run build

# اجرا
npm start

# تست
curl http://localhost:3000/api/health
```

---

## ⚠️ نکات مهم

### 1. پروژه از npm استفاده می‌کند (نه pnpm)

```bash
# ❌ قبلاً
pnpm install

# ✅ حالا
npm install --legacy-peer-deps
```

### 2. Vercel فقط Frontend را serve می‌کند

```
Frontend (Vercel) → Backend (Railway) → Database (Supabase)
```

### 3. CORS حتماً باید تنظیم شود

Backend باید domain Vercel را accept کند.

### 4. Environment Variables

**Vercel** (Frontend):
- `VITE_API_URL` - آدرس backend

**Railway** (Backend):
- `DATABASE_URL`
- `JWT_SECRET`
- `NODE_ENV=production`

---

## 🐛 مشکلات رایج

### خطا: `ERR_PNPM_OUTDATED_LOCKFILE`

✅ **حل شد!** `pnpm-lock.yaml` حذف شد.

### خطا: `Cannot find module`

```bash
# در Vercel Settings:
Install Command: npm install --legacy-peer-deps
```

### خطا: `CORS`

```typescript
// در backend
app.use(cors({ origin: 'https://your-app.vercel.app' }));
```

---

## ✅ Checklist

قبل از push به GitHub:

- [x] فایل‌های PHP حذف شدند
- [x] `pnpm-lock.yaml` حذف شد
- [x] `package.json` درست شد
- [x] `vercel.json` ایجاد شد
- [x] `.vercelignore` ایجاد شد
- [x] `npm run build` موفق بود
- [ ] تغییرات commit شدند
- [ ] به GitHub push شدند
- [ ] در Vercel import شدند

---

## 🎉 آماده دیپلوی!

```bash
# Commit
git add .
git commit -m "feat: prepare for Vercel deployment"

# Push
git push origin main

# سپس به Vercel بروید و Import کنید!
```

---

## 📞 کمک بیشتر

راهنمای کامل: [docs/VERCEL_DEPLOYMENT.md](docs/VERCEL_DEPLOYMENT.md)

---

✅ **همه چیز آماده است!** 🚀

