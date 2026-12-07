import type { Locale } from "../engine/types";
import { t } from "../i18n";

export function Footer({ lang }: { readonly lang: Locale }) {
  return (
    <footer className="mx-auto flex w-full max-w-lg items-center justify-center gap-2 px-gutter pb-section text-small text-text-muted">
      <img src="/assets/props/paw.svg" alt="" aria-hidden="true" width={24} height={24} className="size-6" />
      <p>{t(lang, "footer.line")}</p>
    </footer>
  );
}
