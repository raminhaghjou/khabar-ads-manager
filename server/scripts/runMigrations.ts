import { migrate } from "drizzle-orm/mysql2/migrator";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is required to run migrations");
  }

  const connection = await mysql.createConnection(connectionString);
  const db = drizzle(connection);

  const migrationsFolder = path.resolve(__dirname, "../../drizzle");

  console.info("[Migrations] Running pending migrations...");
  await migrate(db, { migrationsFolder });
  console.info("[Migrations] Completed successfully.");

  await connection.end();
}

main().catch((error) => {
  console.error("[Migrations] Failed:", error);
  process.exit(1);
});



