import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n-config";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const links: { href: string; label: string }[] = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/treatments`, label: dict.nav.treatments },
    { href: `/${locale}/products`, label: dict.nav.products },
    { href: `/${locale}/assessment`, label: dict.nav.assessment },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-beige-dark/60 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link href={`/${locale}`} className="font-display text-lg tracking-wide text-charcoal">
          {dict.meta.siteName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-charcoal-soft transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <LanguageSwitcher current={locale} />
      </div>

      {/* Mobile nav */}
      <nav className="flex items-center gap-5 overflow-x-auto border-t border-beige-dark/40 px-6 py-2 md:hidden">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-xs text-charcoal-soft hover:text-gold"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
