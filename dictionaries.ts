import Image from "next/image";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n-config";
import type { Product } from "@/data/products";
import WhatsAppButton from "./WhatsAppButton";
import { productInquiryMessage } from "@/lib/whatsapp";

export default function ProductCard({
  product,
  locale,
  dict,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
}) {
  const name = product.name[locale];

  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-beige-dark/50 bg-white">
      <div className="relative aspect-square w-full bg-beige">
        <Image src={product.image} alt={name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs uppercase tracking-wide text-gold">{product.brand}</p>
        <h3 className="mt-1 font-display text-lg text-charcoal">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
          {product.description[locale]}
        </p>

        <dl className="mt-3 space-y-1.5 text-xs">
          <div>
            <dt className="inline font-semibold text-charcoal">{dict.products.ingredients}: </dt>
            <dd className="inline text-charcoal-soft">{product.ingredients[locale]}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-charcoal">{dict.products.suitability}: </dt>
            <dd className="inline text-charcoal-soft">{product.suitability[locale]}</dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-base text-charcoal">{product.price}</span>
        </div>

        <div className="mt-4">
          <WhatsAppButton
            message={productInquiryMessage(locale, name)}
            label={dict.cta.purchaseProduct}
            variant="outline"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
