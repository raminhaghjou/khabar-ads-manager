import "dotenv/config";
import { hashPassword } from "../_core/auth";
import { createUser, getUserByUsername } from "../db";

async function createAdminUser() {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const name = process.env.ADMIN_NAME || "مدیر سیستم";
  const email = process.env.ADMIN_EMAIL || "admin@example.com";

  console.log(`📝 در حال ایجاد کاربر admin...`);
  console.log(`   نام کاربری: ${username}`);
  if (!process.env.ADMIN_PASSWORD) {
    console.log(`   رمز عبور: ${password} (پیش‌فرض)`);
  }

  // Check if admin user already exists
  const existingUser = await getUserByUsername(username);
  if (existingUser) {
    console.log(`✅ کاربر admin با نام کاربری "${username}" از قبل وجود دارد`);
    return;
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create admin user
  await createUser({
    username,
    password: hashedPassword,
    name,
    email,
    role: "admin",
  });

  console.log(`✅ کاربر admin با موفقیت ایجاد شد:`);
  console.log(`   نام کاربری: ${username}`);
  console.log(`   رمز عبور: ${password}`);
  console.log(`   ⚠️ لطفاً پس از اولین ورود، رمز عبور را تغییر دهید!`);
}

createAdminUser()
  .then(() => {
    console.log("✅ عملیات با موفقیت انجام شد");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ خطا در ایجاد کاربر admin:", error);
    process.exit(1);
  });

