import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import WhatsAppButton from "@/components/WhatsAppButton";
import { assessmentFollowUpMessage } from "@/lib/whatsapp";

export default async function ThankYouPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { name?: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);
  const name = searchParams.name ?? "";

  return (
    <div className="mx-auto max-w-content px-6 py-24 text-center">
      <div className="molecular-divider mx-auto mb-8 max-w-xs">
        <span className="node" />
        <span className="node" />
        <span className="node" />
      </div>
      <h1 className="font-display text-3xl text-charcoal md:text-4xl">{dict.thankYou.title}</h1>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-charcoal-soft">
        {dict.thankYou.body}
      </p>

      <p className="mt-10 text-sm text-charcoal-soft">{dict.thankYou.whatsappPrompt}</p>
      <div className="mt-4 flex justify-center">
        <WhatsAppButton
          message={assessmentFollowUpMessage(locale, name)}
          label={dict.cta.whatsapp}
        />
      </div>

      <Link
        href={`/${locale}`}
        className="mt-10 inline-block text-sm font-semibold text-gold hover:underline"
      >
        ← {dict.thankYou.backHome}
      </Link>
    </div>
  );
}
