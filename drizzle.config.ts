import { defineConfig } from "drizzle-kit";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required to run drizzle commands");
}

// تشخیص نوع دیتابیس
const dbType = process.env.DATABASE_TYPE?.toLowerCase();
const isPostgres = 
  dbType === "postgres" || 
  dbType === "postgresql" || 
  connectionString.startsWith("postgres://") || 
  connectionString.startsWith("postgresql://");

const dialect = isPostgres ? "postgresql" : "mysql";
const schemaFile = isPostgres ? "./drizzle/schema-postgres.ts" : "./drizzle/schema-mysql.ts";

console.log(`[Drizzle Config] Using ${dialect} with schema: ${schemaFile}`);

export default defineConfig({
  schema: schemaFile,
  out: "./drizzle/migrations",
  dialect: dialect as "mysql" | "postgresql",
  dbCredentials: {
    url: connectionString,
  },
});
