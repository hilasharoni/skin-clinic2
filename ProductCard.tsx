import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n-config";
import ProductCard from "@/components/ProductCard";
import { products, productCategoryOrder } from "@/data/products";

export default async function ProductsPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">{dict.products.eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">
          {dict.products.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
          {dict.products.subtitle}
        </p>
      </div>

      {productCategoryOrder.map((category) => {
        const items = products.filter((p) => p.category === category);
        if (items.length === 0) return null;
        return (
          <section key={category} className="mt-16">
            <h2 className="font-display text-2xl text-charcoal">
              {dict.products.categories[category]}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} dict={dict} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
