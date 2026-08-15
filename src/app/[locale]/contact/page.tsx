import { getTranslations } from 'next-intl/server';
import { getSiteSettings } from '@/lib/data';
import { pick, type Locale } from '@/lib/localized';
import ContactForm from '@/components/contact/ContactForm';

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;

  const [t, settings] = await Promise.all([getTranslations('Contact'), getSiteSettings()]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="text-3xl font-bold text-brand-navy md:text-4xl">{t('title')}</h1>
      <p className="mt-2 text-brand-navy/70">{t('subtitle')}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <ContactForm />
        </div>

        <div className="md:col-span-2">
          <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
            <h2 className="mb-4 font-semibold text-brand-navy">{t('ourInfo')}</h2>
            <dl className="space-y-3 text-sm text-brand-navy/80">
              {settings?.phone && (
                <div>
                  <dt className="font-medium text-brand-navy">{t('callUsLabel')}</dt>
                  <dd dir="ltr" className="text-end">{settings.phone}</dd>
                </div>
              )}
              {settings?.whatsapp && (
                <div>
                  <dt className="font-medium text-brand-navy">{t('whatsappLabel')}</dt>
                  <dd dir="ltr" className="text-end">{settings.whatsapp}</dd>
                </div>
              )}
              {settings?.email && (
                <div>
                  <dt className="font-medium text-brand-navy">{t('emailLabel')}</dt>
                  <dd dir="ltr" className="text-end">{settings.email}</dd>
                </div>
              )}
              {settings && (settings.addressAr || settings.addressEn) && (
                <div>
                  <dt className="font-medium text-brand-navy">{t('address')}</dt>
                  <dd>{pick(settings, 'address', l)}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
