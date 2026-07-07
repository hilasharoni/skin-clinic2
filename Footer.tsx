import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import { CLINIC_EMAIL, CLINIC_CITY } from "@/lib/constants";
import WhatsAppButton from "@/components/WhatsAppButton";
import { generalInquiryMessage } from "@/lib/whatsapp";

export default async function ContactPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);

  const rows = [
    { label: dict.contact.email, value: CLINIC_EMAIL },
    { label: dict.contact.location, value: CLINIC_CITY[locale] },
    { label: dict.contact.hours, value: dict.contact.hoursValue },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">{dict.contact.eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">
          {dict.contact.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
          {dict.contact.subtitle}
        </p>

        <div className="mt-8">
          <WhatsAppButton message={generalInquiryMessage(locale)} label={dict.cta.whatsapp} />
        </div>

        <dl className="mt-14 space-y-5 text-start">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between border-b border-beige-dark/50 pb-3">
              <dt className="text-sm font-semibold text-charcoal">{row.label}</dt>
              <dd className="text-sm text-charcoal-soft">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
