import Link from "next/link";
import { getDictionary, locales } from "../lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileNav from "./MobileNav";

export default function Navbar({ name, locale }) {
  const { nav } = getDictionary(locale);
  const languageNames = Object.fromEntries(locales.map((code) => [code, getDictionary(code).languageName]));
  const links = [
    { href: `/${locale}#about`, label: nav.about },
    { href: `/${locale}#projects`, label: nav.projects },
    { href: `/${locale}#contact`, label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-sm">
      <nav aria-label={nav.label} className="wrapper flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center text-[15px] font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
        >
          {name}
        </Link>

        <div className="flex items-center gap-2 sm:gap-5">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />

          <LanguageSwitcher locale={locale} label={nav.language} names={languageNames} />

          <MobileNav links={links} openLabel={nav.openMenu} closeLabel={nav.closeMenu} />
        </div>
      </nav>
    </header>
  );
}
