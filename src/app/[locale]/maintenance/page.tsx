import { getTranslations } from 'next-intl/server';
import { getMaintenancePlans, getSiteSettings } from '@/lib/data';
import { pick, formatPrice, splitFeatures, type Locale } from '@/lib/localized';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export default async function MaintenancePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;

  const [t, plans, settings] = await Promise.all([
    getTranslations('Maintenance'),
    getMaintenancePlans(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-brand-navy md:text-4xl">{t('title')}</h1>
        <p className="mt-3 text-brand-navy/70">{t('subtitle')}</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan, index) => {
          const features = splitFeatures(pick(plan, 'features', l));
          const isHighlighted = index === 1;
          const whatsappLink = buildWhatsAppLink(settings?.whatsapp, pick(plan, 'name', l), l);

          return (
            <div
              key={plan.id}
              className={
                'flex flex-col rounded-3xl border p-8 ' +
                (isHighlighted
                  ? 'border-brand-sky bg-brand-navy text-white shadow-xl md:-translate-y-3'
                  : 'border-brand-border bg-white')
              }
            >
              <h2 className={'text-xl font-bold ' + (isHighlighted ? 'text-white' : 'text-brand-navy')}>
                {pick(plan, 'name', l)}
              </h2>
              {pick(plan, 'description', l) && (
                <p className={'mt-2 text-sm ' + (isHighlighted ? 'text-white/70' : 'text-brand-navy/60')}>
                  {pick(plan, 'description', l)}
                </p>
              )}

              <p className="mt-5">
                <span className={'text-3xl font-bold ' + (isHighlighted ? 'text-white' : 'text-brand-sky')}>
                  {formatPrice(plan.price, plan.currency, l)}
                </span>
                {plan.price != null && (
                  <span className={isHighlighted ? 'text-white/60' : 'text-brand-navy/50'}> {t('perMonth')}</span>
                )}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <span className={isHighlighted ? 'text-brand-sky' : 'text-brand-sky'}>✓</span>
                    <span className={isHighlighted ? 'text-white/90' : 'text-brand-navy/80'}>{feature}</span>
                  </li>
                ))}
              </ul>

              {settings?.whatsapp && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    'mt-8 rounded-full px-6 py-3 text-center font-semibold transition-opacity hover:opacity-90 ' +
                    (isHighlighted ? 'bg-brand-sky text-white' : 'bg-brand-navy text-white')
                  }
                >
                  {t('requestPlan')}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
