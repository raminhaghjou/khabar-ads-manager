#!/usr/bin/env tsx
/**
 * اسکریپت برای اجرای migration
 * 
 * استفاده:
 * npm run db:migrate
 */

import { execSync } from "child_process";
import * as dotenv from "dotenv";

dotenv.config();

const dbType = process.env.DATABASE_TYPE || "mysql";
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  console.error("❌ DATABASE_URL is not set in .env");
  process.exit(1);
}

console.log(`\n🚀 Running migrations for ${dbType.toUpperCase()}...\n`);

try {
  execSync("drizzle-kit migrate", {
    stdio: "inherit",
    env: {
      ...process.env,
      DATABASE_TYPE: dbType,
      DATABASE_URL: dbUrl,
    },
  });
  
  console.log(`\n✅ Migrations completed successfully for ${dbType.toUpperCase()}\n`);
} catch (error) {
  console.error(`\n❌ Failed to run migrations for ${dbType.toUpperCase()}\n`);
  process.exit(1);
}


