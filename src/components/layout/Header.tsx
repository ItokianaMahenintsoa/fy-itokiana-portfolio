import { useTranslations } from "next-intl";

import { HeaderBackdrop } from "@/components/layout/HeaderBackdrop";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { LocalClock } from "@/components/ui/LocalClock";

const navItems = [
  { href: "#projets", key: "projects" },
  { href: "#apropos", key: "about" },
  { href: "#contact", key: "contact" },
] as const;

const SENTINEL_ID = "header-sentinel";

export function Header() {
  const t = useTranslations("Header");

  return (
    <>
      <div
        id={SENTINEL_ID}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
      />
      <header id="top" className="sticky top-0 z-40">
        <HeaderBackdrop sentinelId={SENTINEL_ID} />
        <div className="shell grid h-20 grid-cols-[1fr_auto_1fr] items-center">
          <a
            href="#top"
            aria-label={t("logoLabel")}
            className="justify-self-start text-label-lg font-medium"
          >
            Fy<span className="text-accent">.</span>
          </a>

          <nav aria-label={t("navLabel")} className="hidden md:block">
            <ul className="flex items-center gap-8 text-label-lg text-muted">
              {navItems.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{t(item.key)}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-start-3 flex items-center gap-6 justify-self-end">
            <LanguageSwitch label={t("languageLabel")} />
            <LocalClock
              label={t("clockLabel")}
              accessibleLabel={t("clockAccessibleLabel")}
            />
          </div>
        </div>
      </header>
    </>
  );
}
