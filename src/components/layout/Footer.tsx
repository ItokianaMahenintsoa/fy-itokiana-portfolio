import { useTranslations } from "next-intl";

import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { site } from "@/data/site";

export function Footer() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="shell">
      <div className="flex flex-col gap-4 border-t py-8 text-label md:flex-row md:items-center md:justify-between">
        <p className="text-faint">{t("copyright", { year })}</p>

        <nav aria-label={t("socialLabel")}>
          <ul className="flex items-center gap-6 text-muted">
            {site.social.map((link) => (
              <li key={link.name}>
                <AnimatedLink href={link.url}>{link.name}</AnimatedLink>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-muted">
          <AnimatedLink href="#top">{t("backToTop")}</AnimatedLink>{" "}
          <span aria-hidden="true">↑</span>
        </p>
      </div>
    </footer>
  );
}
