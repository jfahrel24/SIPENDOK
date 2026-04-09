import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Allow iframe embedding for Google Sites
  app.use((req, res, next) => {
    res.setHeader("Content-Security-Policy", "frame-ancestors 'self' https://sites.google.com https://*.google.com;");
    res.removeHeader("X-Frame-Options");
    next();
  });

  // GAS URL Proxy
  const GAS_URL = 'https://script.google.com/macros/s/AKfycbxMFX9-vzJUIDil2qM8zNlhaUF_o2JLkhpsiG9DUDfEOwd6WUJwkpRQUhxuTb0y9Ap4/exec';

  app.get("/api/documents", async (req, res) => {
    try {
      const response = await fetch(GAS_URL, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`GAS Error Body: ${errorText.substring(0, 500)}`);
        throw new Error(`GAS responded with status: ${response.status}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Proxy error:", error);
      res.status(500).json({ error: "Failed to fetch documents from GAS. Please ensure the Google Apps Script is deployed as a Web App and access is set to 'Anyone'." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
