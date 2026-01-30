import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sitemap from "vite-plugin-sitemap";

export default defineConfig({
  plugins: [
    react(),

    // ✅ SEO: Auto-generate sitemap.xml on build
    sitemap({
      hostname: "https://brand-ignite.com",
      dynamicRoutes: [
        "/", 
        "/about",
        "/contact",
        "/services",
      ],
    }),
  ],

  // ✅ Dev server (unchanged – Cloudflare / Hostinger safe)
  server: {
    host: true,         // allow external access
    allowedHosts: true, // allow all hosts (Cloudflare tunnel safe)
  },
});
