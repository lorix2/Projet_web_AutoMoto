import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",

  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true,
    host: true,
    origin: "http://0.0.0.0:5174",
    mimeTypes: {
      '.js': 'application/javascript'
    },
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_INTERNAL_URL || 'http://backend:8000',
        changeOrigin: true,
      },
    },
  },
});
