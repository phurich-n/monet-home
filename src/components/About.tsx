import type { Locale } from "../engine/types";
import { t } from "../i18n";

/** การ์ด About: ข้อความจาก dictionary เท่านั้น (spec §5) */
export function About({ lang }: { readonly lang: Locale }) {
  return (
    <section className="mx-auto w-full max-w-lg px-gutter pb-section">
      <div className="rounded-card border-2 border-border bg-surface p-card shadow-sticker">
        <h2 className="font-display text-h1 font-bold">{t(lang, "about.title")}</h2>
        <p className="mt-stack">{t(lang, "about.body")}</p>
      </div>
    </section>
  );
}
