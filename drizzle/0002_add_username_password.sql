-- Migration: Add username and password, remove openId
-- This migration converts from OAuth-based auth to username/password auth

-- Step 1: Add new columns (nullable first)
ALTER TABLE `users` 
  ADD COLUMN `username` varchar(64) NULL,
  ADD COLUMN `password` varchar(255) NULL;

-- Step 2: Create temporary admin user if no users exist
-- (This will be handled by the createAdminUser script)

-- Step 3: Make username and password NOT NULL (after data migration)
-- Note: You need to populate username and password for existing users first
-- For now, we'll make them nullable and handle in application code

-- Step 4: Remove old OAuth columns (optional - can be done later)
-- ALTER TABLE `users` DROP COLUMN `openId`;
-- ALTER TABLE `users` DROP COLUMN `loginMethod`;

-- Step 5: Add unique constraint on username
ALTER TABLE `users` ADD UNIQUE KEY `users_username_unique` (`username`);

