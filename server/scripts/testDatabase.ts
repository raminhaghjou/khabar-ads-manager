import mysql from "mysql2/promise";

async function main() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is required to test the database connection");
  }

  const connection = await mysql.createConnection(connectionString);
  const start = Date.now();
  const [rows] = await connection.query("SELECT 1 AS result");
  const duration = Date.now() - start;

  await connection.end();

  console.info("[DB Test] Connection OK in %dms", duration);
  console.info("[DB Test] Result:", rows);
}

main().catch((error) => {
  console.error("[DB Test] Failed:", error);
  process.exit(1);
});



