import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables from .env if present
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Log env status (without exposing secrets)
  console.log("Supabase URL present:", !!(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL));
  console.log("Supabase Anon Key present:", !!(process.env.SUPABASE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY));

  // Health and config APIs
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/config", (req, res) => {
    res.json({
      supabaseUrl: process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "",
      supabaseAnonKey: process.env.SUPABASE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "",
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // In development, intercept HTML requests to inject env variables synchronously
    app.use(async (req, res, next) => {
      const url = req.originalUrl;
      const isHtmlRequest = 
        (req.headers.accept?.includes("text/html") || url === "/" || (!url.includes(".") && !url.startsWith("/api"))) &&
        !url.startsWith("/@") && 
        !url.startsWith("/node_modules/");
      
      if (isHtmlRequest) {
        try {
          let html = await fs.promises.readFile(path.resolve(process.cwd(), "index.html"), "utf-8");
          html = await vite.transformIndexHtml(url, html);
          
          // Inject our window.ENV config script
          const envScript = `
            <script id="env-config">
              window.ENV = {
                VITE_SUPABASE_URL: ${JSON.stringify(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "")},
                VITE_SUPABASE_ANON_KEY: ${JSON.stringify(process.env.SUPABASE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "")}
              };
            </script>
          `;
          html = html.replace("</head>", `${envScript}</head>`);
          
          res.status(200).set({ "Content-Type": "text/html" }).end(html);
          return;
        } catch (e) {
          vite.ssrFixStacktrace(e as Error);
          next(e);
          return;
        }
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    // In production, handle index.html routing with config injection
    app.get("*", async (req, res, next) => {
      const url = req.url;
      const isHtmlRequest = 
        (req.headers.accept?.includes("text/html") || url === "/" || (!url.includes(".") && !url.startsWith("/api"))) &&
        !url.startsWith("/assets/");

      if (isHtmlRequest) {
        try {
          let html = await fs.promises.readFile(path.join(distPath, "index.html"), "utf-8");
          const envScript = `
            <script id="env-config">
              window.ENV = {
                VITE_SUPABASE_URL: ${JSON.stringify(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "")},
                VITE_SUPABASE_ANON_KEY: ${JSON.stringify(process.env.SUPABASE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "")}
              };
            </script>
          `;
          html = html.replace("</head>", `${envScript}</head>`);
          res.status(200).set({ "Content-Type": "text/html" }).end(html);
          return;
        } catch (err) {
          next(err);
          return;
        }
      }
      next();
    });

    // Serve static files
    app.use(express.static(distPath));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
