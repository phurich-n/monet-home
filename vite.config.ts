import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";
import { injectSiteMeta, siteOrigin } from "./src/build/siteMeta";

export default defineConfig(({ mode }) => {
  // SITE_URL (เช่น https://example.com) ให้ release-engineer ตั้งตอน deploy; ไม่ตั้ง = ไม่ใส่ og:url และไม่เดาโดเมน
  const origin = siteOrigin(loadEnv(mode, ".", "").SITE_URL);
  return {
    plugins: [
      react(),
      tailwindcss(),
      { name: "site-url-meta", transformIndexHtml: (html: string) => (origin ? injectSiteMeta(html, origin) : html) },
    ],
    test: { include: ["src/**/*.test.ts"] },
  };
});
