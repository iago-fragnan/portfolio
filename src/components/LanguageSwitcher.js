"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { locales } from "../lib/i18n";

const shortNames = { "pt-BR": "PT", "en-US": "EN" };

export default function LanguageSwitcher({ locale, label, names }) {
  const switcherRef = useRef(null);
  const [, , ...rest] = usePathname().split("/");
  const path = rest.length ? `/${rest.join("/")}` : "";

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const clearSwitchFlag = (event) => {
      if (!switcherRef.current?.contains(event.target)) {
        delete document.documentElement.dataset.langSwitch;
      }
    };
    document.addEventListener("click", clearSwitchFlag, true);
    return () => document.removeEventListener("click", clearSwitchFlag, true);
  }, []);

  return (
    <ul
      ref={switcherRef}
      aria-label={label}
      className="flex items-center rounded-md border border-border bg-surface-subtle p-0.5"
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <li key={code}>
            <Link
              href={`/${code}${path}`}
              scroll={false}
              lang={code}
              hrefLang={code}
              aria-label={names[code]}
              aria-current={active ? "true" : undefined}
              onClick={() => {
                document.documentElement.dataset.langSwitch = "";
              }}
              className={`flex h-8.5 min-w-9 items-center justify-center rounded-[5px] px-2 font-mono text-xs font-medium transition-colors ${
                active
                  ? "bg-surface text-foreground shadow-[0_1px_2px_rgb(20_20_19/0.06)]"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {shortNames[code]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
