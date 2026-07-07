import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import AssessmentForm from "@/components/AssessmentForm";

export default async function AssessmentPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">{dict.assessment.eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">
          {dict.assessment.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
          {dict.assessment.subtitle}
        </p>
      </div>

      <div className="mt-14">
        <AssessmentForm locale={locale} dict={dict} />
      </div>
    </div>
  );
}
