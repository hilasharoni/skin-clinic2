import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import Hero from "@/components/Hero";
import SectionDivider from "@/components/SectionDivider";
import TreatmentCard from "@/components/TreatmentCard";
import { treatments } from "@/data/treatments";

export default async function HomePage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);
  const featured = treatments.filter((t) => t.featured);

  return (
    <>
      <Hero locale={locale} dict={dict} />

      <SectionDivider />

      {/* Key benefits */}
      <section className="mx-auto max-w-content px-6 py-16">
        <p className="eyebrow text-center">{dict.home.benefitsEyebrow}</p>
        <h2 className="mt-3 text-center font-display text-3xl text-charcoal">
          {dict.home.benefitsTitle}
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            { title: dict.home.benefit1Title, body: dict.home.benefit1Body },
            { title: dict.home.benefit2Title, body: dict.home.benefit2Body },
            { title: dict.home.benefit3Title, body: dict.home.benefit3Body },
          ].map((b) => (
            <div key={b.title} className="text-center md:text-start">
              <h3 className="font-display text-lg text-charcoal">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Philosophy preview */}
      <section className="bg-beige/50">
        <div className="mx-auto max-w-content px-6 py-16 text-center">
          <p className="eyebrow">{dict.home.philosophyEyebrow}</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl text-charcoal">
            {dict.home.philosophyTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-charcoal-soft">
            {dict.home.philosophyBody}
          </p>
          <Link
            href={`/${locale}/about`}
            className="mt-6 inline-block text-sm font-semibold text-gold hover:underline"
          >
            {dict.home.philosophyLink} →
          </Link>
        </div>
      </section>

      {/* Featured treatments */}
      <section className="mx-auto max-w-content px-6 py-16">
        <p className="eyebrow text-center">{dict.home.featuredEyebrow}</p>
        <h2 className="mt-3 text-center font-display text-3xl text-charcoal">
          {dict.home.featuredTitle}
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {featured.map((t) => (
            <TreatmentCard key={t.id} treatment={t} locale={locale} dict={dict} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href={`/${locale}/treatments`}
            className="text-sm font-semibold text-gold hover:underline"
          >
            {dict.home.featuredLink} →
          </Link>
        </div>
      </section>
    </>
  );
}
