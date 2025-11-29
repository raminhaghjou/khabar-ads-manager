#!/usr/bin/env tsx
/**
 * اسکریپت تست اتصال دیتابیس
 * 
 * استفاده:
 * npm run test:db
 */

import * as dotenv from "dotenv";
import { getDb, getDatabaseType } from "../server/db";

dotenv.config();

async function testConnection() {
  console.log("🔍 Testing database connection...\n");
  
  const dbUrl = process.env.DATABASE_URL;
  const dbType = process.env.DATABASE_TYPE || "auto-detect";
  
  console.log(`📊 Database Type: ${dbType}`);
  console.log(`🔗 Database URL: ${dbUrl?.substring(0, 30)}...\n`);
  
  try {
    const db = await getDb();
    
    if (!db) {
      console.error("❌ Failed to connect: db is null");
      process.exit(1);
    }
    
    const detectedType = getDatabaseType();
    console.log(`✅ Connected successfully to ${detectedType.toUpperCase()}!\n`);
    
    // تست کوئری
    console.log("🧪 Running test query...");
    const result = await db.execute("SELECT 1 as test");
    console.log("✅ Test query successful:", result);
    
    console.log("\n✨ Database connection is working perfectly!\n");
    process.exit(0);
    
  } catch (error) {
    console.error("\n❌ Database connection failed:");
    console.error(error);
    console.error("\n💡 Tips:");
    console.error("  - Check DATABASE_URL in .env");
    console.error("  - Ensure database server is running");
    console.error("  - Verify username/password");
    console.error("  - Check network connectivity\n");
    process.exit(1);
  }
}

testConnection();


