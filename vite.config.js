import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,              // 🔑 REQUIRED
    allowedHosts: true,      // 🔑 allow ALL external hosts (Cloudflare)
  },
});
