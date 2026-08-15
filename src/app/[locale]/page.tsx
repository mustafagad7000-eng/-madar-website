import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getCategories, getFeaturedProducts, getSiteSettings } from '@/lib/data';
import { pick, type Locale } from '@/lib/localized';
import ProductCard from '@/components/products/ProductCard';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;

  const [tHome, categories, featuredProducts, settings] = await Promise.all([
    getTranslations('Home'),
    getCategories(),
    getFeaturedProducts(),
    getSiteSettings(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <Image
          src="/images/hero/abstract-blue-circuit-technology.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-20 md:py-28">
          <h1 className="max-w-2xl text-3xl font-bold md:text-5xl">
            {settings ? pick(settings, 'heroTitle', l) : 'Madar Technology'}
          </h1>
          <p className="max-w-xl text-brand-sky-light/90 text-base md:text-lg">
            {settings ? pick(settings, 'heroSubtitle', l) : ''}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-brand-sky px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-sky/90"
            >
              {tHome('heroCta')}
            </Link>
            <Link
              href="/maintenance"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {tHome('heroSecondaryCta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 text-2xl font-bold text-brand-navy">{tHome('categoriesTitle')}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-brand-border bg-white p-4 text-center transition-shadow hover:shadow-lg"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-brand-surface">
                <Image
                  src={category.imageUrl ?? '/images/placeholders/accessories.svg'}
                  alt={pick(category, 'name', l)}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-sm font-semibold text-brand-navy">{pick(category, 'name', l)}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      {featuredProducts.length > 0 && (
        <section className="bg-brand-surface">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-brand-navy">{tHome('featuredTitle')}</h2>
              <Link href="/products" className="text-sm font-semibold text-brand-sky hover:underline">
                {tHome('viewAll')}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} locale={l} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Maintenance teaser */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-brand-navy px-6 py-12 text-center text-white md:flex-row md:text-start">
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{tHome('maintenanceTeaserTitle')}</h2>
            <p className="mt-2 text-white/80">{tHome('maintenanceTeaserText')}</p>
          </div>
          <Link
            href="/maintenance"
            className="shrink-0 rounded-full bg-brand-sky px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-sky/90"
          >
            {tHome('viewPlans')}
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-brand-navy">{tHome('whyUsTitle')}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: tHome('whyUs1Title'), text: tHome('whyUs1Text') },
            { title: tHome('whyUs2Title'), text: tHome('whyUs2Text') },
            { title: tHome('whyUs3Title'), text: tHome('whyUs3Text') },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-brand-border bg-white p-6">
              <h3 className="mb-2 font-semibold text-brand-navy">{item.title}</h3>
              <p className="text-sm text-brand-navy/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
