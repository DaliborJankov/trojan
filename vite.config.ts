import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      proxy: {
        "/api": {
          target: "https://data-gateway.api.trojan.com/v1",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
          headers: {
            "x-api-key": env.VITE_X_API_KEY,
          },
        },
        "/ws": {
          target: "wss://rtc.api.trojan.com/v1",
          ws: true,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/ws/, ""),
          configure: (proxy, _options) => {
            proxy.on("proxyReqWs", (proxyReq, _req, _socket) => {
              proxyReq.setHeader("x-api-key", env.VITE_X_API_KEY);
            });
          },
        },
      },
    },
  };
});
