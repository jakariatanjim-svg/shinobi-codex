import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Version is injected at build time by CI (APP_VERSION / VITE_APP_VERSION); falls back to "dev" locally.
const rawVersion = (process.env.APP_VERSION || process.env.VITE_APP_VERSION || "dev").trim();
const appVersion = rawVersion.replace(/^v/i, "") || "dev";
const appVersionLabel = appVersion === "dev" ? "dev" : `v${appVersion}`;

// https://vite.dev/config/
export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __APP_VERSION_LABEL__: JSON.stringify(appVersionLabel),
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "inject-html-app-version",
      transformIndexHtml(html: string) {
        return html.replace(/%APP_VERSION_LABEL%/g, appVersionLabel);
      },
    },
    viteSingleFile(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
