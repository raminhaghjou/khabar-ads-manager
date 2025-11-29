# راهنمای متغیرهای محیطی

این فایل توضیح می‌دهد که هر متغیر محیطی برای چه استفاده می‌شود و آیا می‌توان آن را حذف کرد یا نه.

## 📋 متغیرهای ضروری

این متغیرها باید حتماً تنظیم شوند و پروژه بدون آن‌ها کار نمی‌کند:

### `DATABASE_URL`
- **استفاده**: اتصال به دیتابیس MySQL
- **فرمت**: `mysql://username:password@host:port/database_name`
- **مثال**: `mysql://root:mypassword@localhost:3306/khabar_ads_manager`
- **حذف**: ❌ نمی‌توان حذف کرد

### `JWT_SECRET`
- **استفاده**: رمزگذاری JWT و کوکی‌های احراز هویت
- **مثال**: `my-super-secret-key-12345`
- **تولید**: `openssl rand -base64 32`
- **حذف**: ❌ نمی‌توان حذف کرد

### `VITE_APP_ID`
- **استفاده**: شناسه اپلیکیشن برای OAuth (در `client/src/const.ts`)
- **مثال**: `my-app-id-123`
- **حذف**: ❌ نمی‌توان حذف کرد

### `VITE_OAUTH_PORTAL_URL`
- **استفاده**: URL پورتال OAuth برای فرانت‌اند (در `client/src/const.ts`)
- **مثال**: `https://auth.example.com`
- **حذف**: ❌ نمی‌توان حذف کرد

### `OAUTH_SERVER_URL`
- **استفاده**: URL سرور OAuth برای بک‌اند (در `server/_core/sdk.ts`)
- **مثال**: `https://auth.example.com`
- **حذف**: ❌ نمی‌توان حذف کرد

### `OWNER_OPEN_ID`
- **استفاده**: شناسه کاربری که به صورت خودکار نقش admin دریافت می‌کند (در `server/db.ts`)
- **مثال**: `user-openid-12345`
- **حذف**: ❌ نمی‌توان حذف کرد (اما می‌توانید خالی بگذارید اگر admin نمی‌خواهید)

## 📋 متغیرهای اختیاری

این متغیرها فقط در صورت استفاده از قابلیت‌های خاص نیاز هستند:

### `VITE_APP_TITLE`
- **استفاده**: عنوان اپلیکیشن (در `client/src/const.ts`)
- **پیش‌فرض**: `"App"` (در صورت عدم تنظیم)
- **مثال**: `مدیر آگهی خبر`
- **حذف**: ✅ می‌توان حذف کرد (از پیش‌فرض استفاده می‌شود)

### `BUILT_IN_FORGE_API_URL` و `BUILT_IN_FORGE_API_KEY`
- **استفاده**: برای قابلیت‌های AI/LLM، Voice Transcription، Image Generation و غیره
- **فایل‌های استفاده‌کننده**:
  - `server/storage.ts`
  - `server/_core/voiceTranscription.ts`
  - `server/_core/notification.ts`
  - `server/_core/map.ts`
  - `server/_core/llm.ts`
  - `server/_core/imageGeneration.ts`
  - `server/_core/dataApi.ts`
- **حذف**: ✅ می‌توان حذف کرد (اگر از این قابلیت‌ها استفاده نمی‌کنید)

### `VITE_FRONTEND_FORGE_API_URL` و `VITE_FRONTEND_FORGE_API_KEY`
- **استفاده**: برای کامپوننت Google Maps در فرانت‌اند (در `client/src/components/Map.tsx`)
- **نکته**: این کامپوننت در حال حاضر در پروژه استفاده نمی‌شود
- **حذف**: ✅ می‌توان حذف کرد (اگر از Map استفاده نمی‌کنید)

## 📝 خلاصه

### حداقل متغیرهای مورد نیاز:
```env
DATABASE_URL=mysql://user:pass@localhost:3306/db
JWT_SECRET=your-secret-key
VITE_APP_ID=your-app-id
VITE_OAUTH_PORTAL_URL=https://auth.example.com
OAUTH_SERVER_URL=https://auth.example.com
OWNER_OPEN_ID=your-open-id
```

### متغیرهای پیشنهادی (اما اختیاری):
```env
VITE_APP_TITLE=مدیر آگهی خبر
PORT=3000
NODE_ENV=development
```

### متغیرهای Forge (فقط در صورت نیاز):
```env
BUILT_IN_FORGE_API_URL=
BUILT_IN_FORGE_API_KEY=
VITE_FRONTEND_FORGE_API_URL=
VITE_FRONTEND_FORGE_API_KEY=
```

