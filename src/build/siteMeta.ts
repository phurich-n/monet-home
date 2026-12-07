/** ตรวจ SITE_URL ตอน build: ต้องเป็น URL ที่ parse ได้ แล้วใช้เฉพาะ origin (ตัด path/query ทิ้ง) */
export function siteOrigin(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("not http(s)");
    const { origin } = url;
    return origin;
  } catch {
    throw new Error(`SITE_URL is not a valid absolute http(s) URL: "${raw}"`);
  }
}

/** ใช้ function replacer เพราะค่าที่ผู้ใช้ตั้งอาจมี $& หรือ $1 ซึ่ง String.replace จะขยายให้ถ้าส่งเป็น string */
export function injectSiteMeta(html: string, origin: string): string {
  return html
    .replace('content="/og-image.jpg"', () => `content="${origin}/og-image.jpg"`)
    .replace("</head>", () => `  <meta property="og:url" content="${origin}/" />\n  </head>`);
}
