import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import TreatmentCard from "@/components/TreatmentCard";
import { treatments } from "@/data/treatments";

export default async function TreatmentsPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">{dict.treatments.eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">
          {dict.treatments.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
          {dict.treatments.subtitle}
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {treatments.map((t) => (
          <TreatmentCard key={t.id} treatment={t} locale={locale} dict={dict} />
        ))}
      </div>
    </div>
  );
}
