import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n-config";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-beige-dark/60 bg-cream">
      <div className="mx-auto max-w-content px-6 py-10 text-center">
        <p className="font-display text-base text-charcoal">{dict.meta.siteName}</p>
        <p className="mt-1 text-sm text-charcoal-soft">{dict.footer.tagline}</p>
        <p className="mt-4 text-xs text-charcoal-soft/70">
          © {year} {dict.meta.siteName}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
