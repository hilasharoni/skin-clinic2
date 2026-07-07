import Image from "next/image";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import SectionDivider from "@/components/SectionDivider";

export default async function AboutPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);

  const steps = [
    { title: dict.about.methodologyStep1, body: dict.about.methodologyStep1Body },
    { title: dict.about.methodologyStep2, body: dict.about.methodologyStep2Body },
    { title: dict.about.methodologyStep3, body: dict.about.methodologyStep3Body },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <p className="eyebrow">{dict.about.eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl leading-tight text-charcoal md:text-4xl">
            {dict.about.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-charcoal-soft">{dict.about.intro}</p>
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-beige">
          <Image
            src="/images/about-portrait.jpg"
            alt={dict.home.heroName}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <SectionDivider />

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl text-charcoal">{dict.about.backgroundTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{dict.about.backgroundBody}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-charcoal">{dict.about.philosophyTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{dict.about.philosophyBody}</p>
        </div>
      </div>

      <SectionDivider />

      <div>
        <h2 className="text-center font-display text-2xl text-charcoal">
          {dict.about.methodologyTitle}
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="text-center md:text-start">
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-lg text-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <SectionDivider />

      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-2xl text-charcoal">{dict.about.trustTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{dict.about.trustBody}</p>
      </div>
    </div>
  );
}
