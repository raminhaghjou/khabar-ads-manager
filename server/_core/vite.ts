import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  // در production، فایل‌ها در dist/public قرار دارند
  // از __dirname استفاده می‌کنیم که در bundle به dist اشاره می‌کند
  // یا از process.cwd() اگر __dirname موجود نباشد
  let distPath: string;
  
  if (typeof __dirname !== "undefined") {
    // در bundle شده، __dirname به dist اشاره می‌کند
    distPath = path.resolve(__dirname, "public");
  } else {
    // fallback به process.cwd()
    distPath = path.resolve(process.cwd(), "public");
  }
  
  // اگر public در کنار index.js نبود، سعی می‌کنیم از cwd استفاده کنیم
  if (!fs.existsSync(distPath)) {
    const altPath = path.resolve(process.cwd(), "public");
    if (fs.existsSync(altPath)) {
      distPath = altPath;
    } else {
      console.error(
        `Could not find the build directory. Tried: ${distPath} and ${altPath}`
      );
      console.error(`Current working directory: ${process.cwd()}`);
      console.error(`__dirname: ${typeof __dirname !== "undefined" ? __dirname : "undefined"}`);
      return;
    }
  }

  console.log(`[Static] Serving files from: ${distPath}`);

  // Serve static files (فقط برای فایل‌های موجود)
  app.use(express.static(distPath, {
    // فقط فایل‌های موجود را serve کن، نه همه چیز
    fallthrough: true,
  }));

  // API routes باید قبل از fallback باشند - اما اینجا نیست چون در index.ts قبل از serveStatic است
  // fall through to index.html if the file doesn't exist (SPA routing)
  // اما فقط برای مسیرهایی که با /api شروع نمی‌شوند
  app.use((req, res, next) => {
    // اگر مسیر با /api شروع می‌شود، next() کن (باید 404 بدهد اگر route وجود نداشته باشد)
    if (req.path.startsWith("/api")) {
      return next();
    }
    // برای بقیه مسیرها، index.html را برگردان
    res.sendFile(path.resolve(distPath, "index.html"), (err) => {
      if (err) {
        next(err);
      }
    });
  });
}
