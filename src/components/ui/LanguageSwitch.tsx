"use client";

import { Fragment } from "react";
import { useLocale } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

import { animatedUnderline } from "./animatedUnderline";

type LanguageSwitchProps = {
  label: string;
};

export function LanguageSwitch({ label }: LanguageSwitchProps) {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-1.5 text-label uppercase"
    >
      {routing.locales.map((target, i) => (
        <Fragment key={target}>
          {i > 0 && <span aria-hidden="true">·</span>}
          {target === locale ? (
            <span aria-current="true" className="text-text">
              {target}
            </span>
          ) : (
            <Link
              href={pathname}
              locale={target}
              lang={target}
              hrefLang={target}
              className={`${animatedUnderline} text-muted`}
            >
              {target}
            </Link>
          )}
        </Fragment>
      ))}
    </div>
  );
}
