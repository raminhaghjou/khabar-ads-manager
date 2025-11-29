#!/usr/bin/env tsx
/**
 * اسکریپت برای تولید migration برای MySQL یا PostgreSQL
 * 
 * استفاده:
 * DATABASE_TYPE=mysql npm run db:generate
 * DATABASE_TYPE=postgres npm run db:generate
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

console.log(`\n🔧 Generating migrations for ${dbType.toUpperCase()}...\n`);

try {
  execSync("drizzle-kit generate", {
    stdio: "inherit",
    env: {
      ...process.env,
      DATABASE_TYPE: dbType,
      DATABASE_URL: dbUrl,
    },
  });
  
  console.log(`\n✅ Migrations generated successfully for ${dbType.toUpperCase()}\n`);
} catch (error) {
  console.error(`\n❌ Failed to generate migrations for ${dbType.toUpperCase()}\n`);
  process.exit(1);
}


