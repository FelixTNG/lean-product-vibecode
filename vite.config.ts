import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "src"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8787",
        changeOrigin: true,
        configure(proxy) {
          proxy.on("error", (_err, _req, res) => {
            const response = res as import("node:http").ServerResponse;
            if (response && !response.headersSent && typeof response.writeHead === "function") {
              response.writeHead(503, { "Content-Type": "application/json" });
              response.end(JSON.stringify({ ok: false, persistence: "off" }));
            }
          });
        },
      },
    },
  },
});
