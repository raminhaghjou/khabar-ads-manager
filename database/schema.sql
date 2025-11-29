-- ============================================
-- دیتابیس مدیر آگهی خبر
-- ============================================
-- این فایل شامل تمام جداول و ساختار دیتابیس است
-- برای استفاده: mysql -u username -p database_name < schema.sql
-- ============================================

-- ایجاد دیتابیس (در صورت نیاز - خط زیر را uncomment کنید)
-- CREATE DATABASE IF NOT EXISTS `khabar_ads_manager` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE `khabar_ads_manager`;

-- ============================================
-- جدول کاربران (Users)
-- ============================================
CREATE TABLE IF NOT EXISTS `users` (
  `id` int AUTO_INCREMENT NOT NULL,
  `username` varchar(64) NOT NULL,
  `password` varchar(255) NOT NULL,
  `name` text,
  `email` varchar(320),
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `lastSignedIn` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `users_id` PRIMARY KEY(`id`),
  CONSTRAINT `users_username_unique` UNIQUE(`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- جدول آگهی‌ها (Advertisements)
-- ============================================
CREATE TABLE IF NOT EXISTS `advertisements` (
  `id` int AUTO_INCREMENT NOT NULL,
  `receiptNumber` varchar(20) NOT NULL,
  `issueDate` varchar(10) NOT NULL,
  `advertiserName` text NOT NULL,
  `amountInWords` text NOT NULL,
  `amountInNumbers` int NOT NULL,
  `numberOfTimes` int NOT NULL,
  `subject` text NOT NULL,
  `orderNumber` varchar(50),
  `signatureLocation` text,
  `paymentMethod` enum('نقدی','چک','رسید') NOT NULL,
  `userId` int NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `advertisements_id` PRIMARY KEY(`id`),
  CONSTRAINT `advertisements_receiptNumber_unique` UNIQUE(`receiptNumber`),
  CONSTRAINT `advertisements_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- جدول تاریخ‌های چاپ (Print Dates)
-- ============================================
CREATE TABLE IF NOT EXISTS `printDates` (
  `id` int AUTO_INCREMENT NOT NULL,
  `advertisementId` int NOT NULL,
  `printDate` varchar(10) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `printDates_id` PRIMARY KEY(`id`),
  CONSTRAINT `printDates_advertisementId_fk` FOREIGN KEY (`advertisementId`) REFERENCES `advertisements`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- جدول قبض‌های حق‌الدرج (Receipts)
-- ============================================
CREATE TABLE IF NOT EXISTS `receipts` (
  `id` int AUTO_INCREMENT NOT NULL,
  `advertisementId` int NOT NULL,
  `receiptContent` text NOT NULL,
  `pdfUrl` varchar(500),
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `receipts_id` PRIMARY KEY(`id`),
  CONSTRAINT `receipts_advertisementId_fk` FOREIGN KEY (`advertisementId`) REFERENCES `advertisements`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- جدول گزارش‌های حسابداری (Reports)
-- ============================================
CREATE TABLE IF NOT EXISTS `reports` (
  `id` int AUTO_INCREMENT NOT NULL,
  `reportType` enum('daily','monthly','yearly') NOT NULL,
  `reportDate` varchar(10) NOT NULL,
  `totalAmount` int NOT NULL,
  `advertisementCount` int NOT NULL,
  `reportContent` text NOT NULL,
  `pdfUrl` varchar(500),
  `userId` int NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `reports_id` PRIMARY KEY(`id`),
  CONSTRAINT `reports_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- جدول شمارنده برای تولید شماره قبض خودکار (Receipt Counter)
-- ============================================
CREATE TABLE IF NOT EXISTS `receiptCounter` (
  `id` int AUTO_INCREMENT NOT NULL,
  `lastNumber` int NOT NULL DEFAULT 0,
  `year` int NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `receiptCounter_id` PRIMARY KEY(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- ایجاد Indexes برای بهبود عملکرد
-- ============================================
CREATE INDEX IF NOT EXISTS `idx_advertisements_userId` ON `advertisements`(`userId`);
CREATE INDEX IF NOT EXISTS `idx_advertisements_issueDate` ON `advertisements`(`issueDate`);
CREATE INDEX IF NOT EXISTS `idx_printDates_advertisementId` ON `printDates`(`advertisementId`);
CREATE INDEX IF NOT EXISTS `idx_receipts_advertisementId` ON `receipts`(`advertisementId`);
CREATE INDEX IF NOT EXISTS `idx_reports_userId` ON `reports`(`userId`);
CREATE INDEX IF NOT EXISTS `idx_reports_reportDate` ON `reports`(`reportDate`);
CREATE INDEX IF NOT EXISTS `idx_receiptCounter_year` ON `receiptCounter`(`year`);

-- ============================================
-- ایجاد کاربر Admin پیش‌فرض
-- ============================================
-- رمز عبور: admin123 (hash شده با bcrypt)
-- ⚠️ توجه: حتماً پس از اولین ورود، رمز عبور را تغییر دهید!
-- ============================================
-- برای امنیت بیشتر، بهتر است از اسکریپت Node.js استفاده کنید:
-- npm run create-admin
-- ============================================
INSERT INTO `users` (`username`, `password`, `name`, `email`, `role`) 
VALUES (
  'admin',
  '$2b$10$RqAJljd9sOryoA7J6qix3uJncUE7n.3hQL/ECGlnZfkc7rA.2/.sG',
  'مدیر سیستم',
  'admin@example.com',
  'admin'
) ON DUPLICATE KEY UPDATE `username`=`username`;

-- ============================================
-- توضیحات جداول
-- ============================================
-- users: کاربران سیستم (admin و user)
-- advertisements: آگهی‌های ثبت شده
-- printDates: تاریخ‌های چاپ برای هر آگهی
-- receipts: قبض‌های حق‌الدرج
-- reports: گزارش‌های حسابداری
-- receiptCounter: شمارنده برای تولید شماره قبض خودکار
-- ============================================

