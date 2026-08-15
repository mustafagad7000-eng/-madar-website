import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getProductBySlug, getRelatedProducts, getSiteSettings } from '@/lib/data';
import { pick, formatPrice, type Locale } from '@/lib/localized';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import ProductCard from '@/components/products/ProductCard';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const l = locale as Locale;

  const product = await getProductBySlug(slug);
  if (!product || !product.isActive) notFound();

  const [t, settings, relatedProducts] = await Promise.all([
    getTranslations('Products'),
    getSiteSettings(),
    getRelatedProducts(product.categoryId, product.id),
  ]);

  const name = pick(product, 'name', l);
  const images = product.images.length > 0 ? product.images : [{ url: '/images/placeholders/accessories.svg' }];
  const whatsappLink = buildWhatsAppLink(settings?.whatsapp, name, l);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/products" className="mb-6 inline-block text-sm text-brand-sky hover:underline">
        ← {t('backToProducts')}
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-brand-surface">
            <Image
              src={images[0].url}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.slice(1).map((img, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-lg bg-brand-surface">
                  <Image src={img.url} alt={name} fill sizes="120px" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-surface px-3 py-1 text-xs font-medium text-brand-navy/70">
              {pick(product.category, 'name', l)}
            </span>
            {product.condition && (
              <span className="rounded-full bg-brand-navy px-3 py-1 text-xs font-semibold text-white">
                {product.condition === 'NEW' ? t('new') : t('imported')}
              </span>
            )}
            {product.featured && (
              <span className="rounded-full bg-brand-sky px-3 py-1 text-xs font-semibold text-white">
                {t('featured')}
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold text-brand-navy md:text-3xl">{name}</h1>
          <p className="mt-3 text-2xl font-bold text-brand-sky">
            {formatPrice(product.price, product.currency, l)}
          </p>

          {pick(product, 'description', l) && (
            <p className="mt-4 leading-relaxed text-brand-navy/80">{pick(product, 'description', l)}</p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {settings?.whatsapp && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                {t('orderWhatsapp')}
              </a>
            )}
            {settings?.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s/g, '')}`}
                className="rounded-full border border-brand-navy px-6 py-3 font-semibold text-brand-navy transition-colors hover:bg-brand-surface"
              >
                {t('callUs')}
              </a>
            )}
            {product.facebookLink && (
              <a
                href={product.facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#1877F2] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                {t('viewOnFacebook')}
              </a>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-brand-navy">{t('relatedProducts')}</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} locale={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
