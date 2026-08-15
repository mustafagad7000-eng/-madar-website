import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pick, formatPrice, type Locale } from '@/lib/localized';

type ProductCardData = {
  slug: string;
  nameAr: string;
  nameEn: string;
  price: number | null;
  currency: string;
  condition: 'NEW' | 'IMPORTED_USED' | null;
  featured: boolean;
  images: { url: string }[];
};

export default async function ProductCard({
  product,
  locale,
}: {
  product: ProductCardData;
  locale: Locale;
}) {
  const t = await getTranslations('Products');
  const image = product.images[0]?.url ?? '/images/placeholders/accessories.svg';

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-white transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-brand-surface">
        <Image
          src={image}
          alt={pick(product, 'name', locale)}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute top-2 start-2 rounded-full bg-brand-sky px-2.5 py-1 text-xs font-semibold text-white">
            {t('featured')}
          </span>
        )}
        {product.condition && (
          <span className="absolute top-2 end-2 rounded-full bg-brand-navy/90 px-2.5 py-1 text-xs font-semibold text-white">
            {product.condition === 'NEW' ? t('new') : t('imported')}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="line-clamp-2 font-semibold text-brand-navy">{pick(product, 'name', locale)}</h3>
        <p className="mt-auto pt-2 font-bold text-brand-sky">
          {formatPrice(product.price, product.currency, locale)}
        </p>
      </div>
    </Link>
  );
}
