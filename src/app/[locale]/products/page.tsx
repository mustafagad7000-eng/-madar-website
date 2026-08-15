import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getCategories, getProducts } from '@/lib/data';
import { pick, type Locale } from '@/lib/localized';
import ProductCard from '@/components/products/ProductCard';

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; condition?: string }>;
}) {
  const { locale } = await params;
  const { category, condition } = await searchParams;
  const l = locale as Locale;

  const isCondition = condition === 'NEW' || condition === 'IMPORTED_USED';

  const [t, categories, products] = await Promise.all([
    getTranslations('Products'),
    getCategories(),
    getProducts({
      categorySlug: category,
      condition: isCondition ? (condition as 'NEW' | 'IMPORTED_USED') : undefined,
    }),
  ]);

  const buildHref = (params: { category?: string; condition?: string }) => {
    const search = new URLSearchParams();
    if (params.category) search.set('category', params.category);
    if (params.condition) search.set('condition', params.condition);
    const qs = search.toString();
    return qs ? `/products?${qs}` : '/products';
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-brand-navy">{t('title')}</h1>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href={buildHref({ condition })}
          className={
            'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ' +
            (!category
              ? 'border-brand-navy bg-brand-navy text-white'
              : 'border-brand-border bg-white text-brand-navy hover:bg-brand-surface')
          }
        >
          {t('allCategories')}
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={buildHref({ category: c.slug, condition })}
            className={
              'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ' +
              (category === c.slug
                ? 'border-brand-navy bg-brand-navy text-white'
                : 'border-brand-border bg-white text-brand-navy hover:bg-brand-surface')
            }
          >
            {pick(c, 'name', l)}
          </Link>
        ))}
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <span className="self-center text-sm font-medium text-brand-navy/60">{t('condition')}:</span>
        <Link
          href={buildHref({ category })}
          className={
            'rounded-full border px-3 py-1 text-xs font-medium transition-colors ' +
            (!isCondition
              ? 'border-brand-sky bg-brand-sky text-white'
              : 'border-brand-border bg-white text-brand-navy hover:bg-brand-surface')
          }
        >
          {t('allConditions')}
        </Link>
        <Link
          href={buildHref({ category, condition: 'NEW' })}
          className={
            'rounded-full border px-3 py-1 text-xs font-medium transition-colors ' +
            (condition === 'NEW'
              ? 'border-brand-sky bg-brand-sky text-white'
              : 'border-brand-border bg-white text-brand-navy hover:bg-brand-surface')
          }
        >
          {t('new')}
        </Link>
        <Link
          href={buildHref({ category, condition: 'IMPORTED_USED' })}
          className={
            'rounded-full border px-3 py-1 text-xs font-medium transition-colors ' +
            (condition === 'IMPORTED_USED'
              ? 'border-brand-sky bg-brand-sky text-white'
              : 'border-brand-border bg-white text-brand-navy hover:bg-brand-surface')
          }
        >
          {t('imported')}
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="py-16 text-center text-brand-navy/60">{t('noProducts')}</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={l} />
          ))}
        </div>
      )}
    </div>
  );
}
