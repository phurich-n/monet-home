import { describe, expect, it } from "vitest";
import { injectSiteMeta, siteOrigin } from "./siteMeta";

describe("siteOrigin", () => {
  it("returns the origin only, and nothing when unset", () => {
    expect(siteOrigin("https://example.com/path/?q=1")).toBe("https://example.com");
    expect(siteOrigin(undefined)).toBeUndefined();
    expect(siteOrigin("")).toBeUndefined();
  });

  it("fails the build on an invalid value", () => {
    expect(() => siteOrigin("example.com")).toThrow(/SITE_URL/);
    expect(() => siteOrigin("data:text/plain,hi")).toThrow(/SITE_URL/);
  });
});

describe("injectSiteMeta", () => {
  it("sets absolute og:image and og:url", () => {
    const out = injectSiteMeta('<meta content="/og-image.jpg" /></head>', "https://example.com");
    expect(out).toContain('content="https://example.com/og-image.jpg"');
    expect(out).toContain('og:url" content="https://example.com/"');
  });

  it("does not expand $ patterns from the value", () => {
    const out = injectSiteMeta('<meta content="/og-image.jpg" /></head>', "https://a.com/$&");
    expect(out).toContain("https://a.com/$&/og-image.jpg");
  });
});
