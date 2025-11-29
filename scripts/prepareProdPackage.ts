import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { build } from "esbuild";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const scriptsDistDir = path.join(distDir, "scripts");
const rootPackagePath = path.join(rootDir, "package.json");
const distPackagePath = path.join(distDir, "package.json");

async function main() {
  if (!fs.existsSync(distDir)) {
    throw new Error("dist directory not found. Run `npm run build` first.");
  }

  fs.mkdirSync(scriptsDistDir, { recursive: true });

  await Promise.all([
    build({
      entryPoints: [path.join(rootDir, "server/scripts/runMigrations.ts")],
      outfile: path.join(scriptsDistDir, "runMigrations.js"),
      bundle: true,
      platform: "node",
      format: "esm",
      target: "node20",
      external: ["mysql2"],
    }),
    build({
      entryPoints: [path.join(rootDir, "server/scripts/testDatabase.ts")],
      outfile: path.join(scriptsDistDir, "testDatabase.js"),
      bundle: true,
      platform: "node",
      format: "esm",
      target: "node20",
      external: ["mysql2"],
    }),
  ]);

  const packageJson = JSON.parse(fs.readFileSync(rootPackagePath, "utf-8"));

  const productionPackage = {
    name: packageJson.name,
    version: packageJson.version,
    type: "module",
    private: false,
    engines: {
      node: ">=20.19.0",
    },
    scripts: {
      start: "NODE_ENV=production node index.js",
      "db:migrate": "node ./scripts/runMigrations.js",
      "db:test": "node ./scripts/testDatabase.js",
    },
    dependencies: packageJson.dependencies,
  };

  fs.writeFileSync(distPackagePath, JSON.stringify(productionPackage, null, 2));

  const envExamplePath = path.join(rootDir, ".env.example");
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, path.join(distDir, ".env.example"));
  }

  console.info("[Build] Production artifacts prepared inside dist/");
}

main().catch((error) => {
  console.error("[Build] Failed to prepare production package:", error);
  process.exit(1);
});

