-- ============================================
-- اسکریپت ایجاد کاربر Admin
-- ============================================
-- این فایل برای ایجاد یا به‌روزرسانی کاربر admin استفاده می‌شود
-- رمز عبور پیش‌فرض: admin123
-- ⚠️ توجه: حتماً پس از اولین ورود، رمز عبور را تغییر دهید!
-- ============================================

-- رمز عبور "admin123" که با bcrypt hash شده است
-- Hash: $2b$10$RqAJljd9sOryoA7J6qix3uJncUE7n.3hQL/ECGlnZfkc7rA.2/.sG
-- 
-- برای تولید hash جدید می‌توانید از Node.js استفاده کنید:
-- const bcrypt = require('bcryptjs');
-- bcrypt.hash('your-password', 10).then(console.log);

INSERT INTO `users` (`username`, `password`, `name`, `email`, `role`) 
VALUES (
  'admin',
  '$2b$10$RqAJljd9sOryoA7J6qix3uJncUE7n.3hQL/ECGlnZfkc7rA.2/.sG',
  'مدیر سیستم',
  'admin@example.com',
  'admin'
) ON DUPLICATE KEY UPDATE 
  `name` = VALUES(`name`),
  `email` = VALUES(`email`),
  `role` = VALUES(`role`);

-- ============================================
-- برای تغییر رمز عبور admin:
-- ============================================
-- 1. از Node.js hash جدید تولید کنید:
--    const bcrypt = require('bcryptjs');
--    bcrypt.hash('new-password', 10).then(console.log);
--
-- 2. سپس این دستور را اجرا کنید:
--    UPDATE `users` SET `password` = 'hash-جدید' WHERE `username` = 'admin';
-- ============================================

