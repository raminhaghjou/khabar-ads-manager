# 📰 مدیر آگهی‌های روزنامه خبر

سیستم جامع مدیریت آگهی‌های حق‌الدرج روزنامه با پشتیبانی از **MySQL** و **PostgreSQL**

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-success)
![Database](https://img.shields.io/badge/Database-MySQL%20%7C%20PostgreSQL-orange)

---

## ✨ ویژگی‌ها

### 🎯 مدیریت آگهی‌ها
- ✅ ثبت آگهی با شماره قبض خودکار
- ✅ تاریخ‌های چاپ متعدد برای هر آگهی
- ✅ صدور قبض حق‌الدرج با فرمت حرفه‌ای
- ✅ چاپ PDF قبض‌ها
- ✅ جستجو و فیلتر پیشرفته

### 📊 گزارش‌گیری
- ✅ گزارش روزانه، ماهانه، سالانه
- ✅ نمودارهای تحلیلی
- ✅ Export به PDF و Excel
- ✅ آمارهای تفضیلی درآمد

### 👥 مدیریت کاربران
- ✅ سیستم احراز هویت امن (JWT)
- ✅ نقش‌های کاربری (Admin / User)
- ✅ مدیریت دسترسی‌ها
- ✅ تاریخچه فعالیت‌ها

### 🌐 چند دیتابیسی
- ✅ پشتیبانی از **MySQL**
- ✅ پشتیبانی از **PostgreSQL**
- ✅ آماده برای **Supabase**
- ✅ تشخیص خودکار نوع دیتابیس

### 🎨 رابط کاربری
- ✅ طراحی مدرن و ریسپانسیو
- ✅ تقویم شمسی (Jalali)
- ✅ Dark Mode
- ✅ UI Components با Radix UI

---

## 🚀 شروع سریع

### پیش‌نیازها

- Node.js 18+ ([دانلود](https://nodejs.org))
- MySQL یا PostgreSQL
- npm یا pnpm

### نصب

```bash
# 1. Clone کردن پروژه
git clone https://github.com/your-username/khabar-ads-manager.git
cd khabar-ads-manager

# 2. نصب dependencies
npm install

# 3. کپی کردن .env
cp .env.example .env

# 4. ویرایش .env و تنظیم DATABASE_URL
# برای MySQL:
# DATABASE_TYPE=mysql
# DATABASE_URL=mysql://user:pass@localhost:3306/khabar_ads_manager

# برای PostgreSQL:
# DATABASE_TYPE=postgres
# DATABASE_URL=postgresql://user:pass@localhost:5432/khabar_ads_manager

# 5. اجرای migrations
npm run db:generate
npm run db:migrate

# 6. ایجاد کاربر admin
npm run create-admin

# 7. اجرای development server
npm run dev
```

سایت روی `http://localhost:3000` در دسترس خواهد بود.

---

## 📦 اسکریپت‌های npm

| دستور | توضیح |
|-------|-------|
| `npm run dev` | اجرای development server با hot reload |
| `npm run build` | Build برای production |
| `npm start` | اجرای production server |
| `npm run db:generate` | تولید migration files |
| `npm run db:migrate` | اجرای migrations |
| `npm run db:push` | تولید و اجرای migrations |
| `npm run db:studio` | باز کردن Drizzle Studio (GUI) |
| `npm run create-admin` | ایجاد کاربر admin |
| `npm test` | اجرای تست‌ها |
| `npm run check` | بررسی TypeScript errors |
| `npm run format` | فرمت کردن کد با Prettier |

---

## 🗄️ انتخاب دیتابیس

این پروژه از **Drizzle ORM** استفاده می‌کند و هم **MySQL** و هم **PostgreSQL** را پشتیبانی می‌کند.

### MySQL (پیشفرض)

```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://user:password@localhost:3306/khabar_ads_manager
```

**مزایا**: پشتیبانی گسترده در shared hosting، آشنایی بیشتر

### PostgreSQL / Supabase

```env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://user:password@localhost:5432/khabar_ads_manager
```

**مزایا**: مدرن، ویژگی‌های پیشرفته، رایگان روی Supabase

**📖 راهنمای کامل**: [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md)

---

## ☁️ دیپلوی

### روی Supabase + Railway/Render

1. **دیتابیس**: استفاده از [Supabase](https://supabase.com) (PostgreSQL رایگان)
2. **Backend**: دیپلوی روی [Railway](https://railway.app) یا [Render](https://render.com)

**📖 راهنمای کامل**: [docs/SUPABASE_DEPLOYMENT.md](docs/SUPABASE_DEPLOYMENT.md)

### روی Shared Hosting (cPanel)

1. **دیتابیس**: MySQL از cPanel
2. **Backend**: Node.js با PM2

**📖 راهنمای کامل**: [docs/NODE_DEPLOYMENT_GUIDE.md](docs/NODE_DEPLOYMENT_GUIDE.md)

---

## 📁 ساختار پروژه

```
khabar_ads_manager/
├── client/                 # Frontend (React)
│   ├── src/
│   │   ├── components/    # UI Components
│   │   ├── pages/         # صفحات
│   │   ├── lib/           # Utilities
│   │   └── hooks/         # React Hooks
│   └── ...
├── server/                # Backend (Express + tRPC)
│   ├── _core/            # Core server logic
│   ├── routers/          # tRPC routes
│   └── db.ts             # Database functions
├── drizzle/              # Database schemas
│   ├── schema-mysql.ts   # MySQL schema
│   ├── schema-postgres.ts # PostgreSQL schema
│   └── schema.ts         # Dynamic loader
├── docs/                 # مستندات
├── scripts/              # اسکریپت‌های کمکی
├── dist/                 # Build output
└── package.json
```

---

## 🛠️ تکنولوژی‌ها

### Frontend
- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **TailwindCSS** - Styling
- **Radix UI** - UI Components
- **TanStack Query** - Data Fetching
- **Wouter** - Routing
- **Jalaali.js** - تقویم شمسی

### Backend
- **Node.js** - Runtime
- **Express** - Web Framework
- **tRPC** - Type-safe API
- **Drizzle ORM** - Database ORM
- **Jose** - JWT Authentication
- **Bcrypt** - Password Hashing

### Database
- **MySQL** یا **PostgreSQL**
- **Drizzle Kit** - Migration Tool

---

## 🔐 امنیت

- 🔒 رمزگذاری رمز عبور با bcrypt
- 🔐 احراز هویت با JWT
- 🛡️ حفاظت در برابر SQL Injection (Drizzle ORM)
- 🚫 CORS محدود شده
- ✅ Input Validation با Zod

---

## 📝 مجوز

این پروژه تحت مجوز **MIT** منتشر شده است.

---

## 🤝 مشارکت

مشارکت‌ها خوش‌آمد هستند!

1. Fork کنید
2. Branch جدید بسازید (`git checkout -b feature/AmazingFeature`)
3. Commit کنید (`git commit -m 'Add some AmazingFeature'`)
4. Push کنید (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

---

## 📞 پشتیبانی

برای سوالات و مشکلات:

- 📧 Email: support@tourismpaper.ir
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/khabar-ads-manager/issues)
- 📖 مستندات: پوشه `/docs`

---

## 📚 مستندات بیشتر

- [راهنمای راه‌اندازی دیتابیس](docs/DATABASE_SETUP.md)
- [دیپلوی روی Supabase](docs/SUPABASE_DEPLOYMENT.md)
- [دیپلوی روی Shared Hosting](docs/NODE_DEPLOYMENT_GUIDE.md)
- [راهنمای توسعه](docs/DEVELOPMENT.md)

---

## ✅ Roadmap

- [x] پشتیبانی از MySQL
- [x] پشتیبانی از PostgreSQL
- [x] دیپلوی روی Supabase
- [ ] پشتیبانی از چند زبان
- [ ] اپلیکیشن موبایل
- [ ] API Documentation (Swagger)
- [ ] Docker Support
- [ ] Automated Testing

---

<div align="center">

**ساخته شده با ❤️ برای روزنامه خبر**

[مشاهده دمو](https://ads.tourismpaper.ir) · [گزارش باگ](https://github.com/your-username/khabar-ads-manager/issues) · [درخواست ویژگی](https://github.com/your-username/khabar-ads-manager/issues)

</div>


