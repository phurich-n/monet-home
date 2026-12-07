import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => {
  // SITE_URL (เช่น https://example.com ไม่มี / ท้าย) ให้ release-engineer ตั้งตอน deploy; ไม่ตั้ง = ไม่ใส่ og:url
  // og:image ต้องเป็น URL เต็มจึงจะขึ้นตอนแชร์ จึงต่อ base ให้เมื่อมีค่าเท่านั้น (ไม่เดาโดเมน)
  const siteUrl = loadEnv(mode, ".", "").SITE_URL?.replace(/\/$/, "");
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "site-url-meta",
        transformIndexHtml: (html: string) =>
          siteUrl
            ? html
                .replace('content="/og-image.jpg"', `content="${siteUrl}/og-image.jpg"`)
                .replace("</head>", `  <meta property="og:url" content="${siteUrl}/" />\n  </head>`)
            : html,
      },
    ],
    test: { include: ["src/**/*.test.ts"] },
  };
});
