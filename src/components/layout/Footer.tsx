import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getSiteSettings } from '@/lib/data';
import { pick, type Locale } from '@/lib/localized';

export default async function Footer({ locale }: { locale: Locale }) {
  const [tNav, tFooter, settings] = await Promise.all([
    getTranslations('Nav'),
    getTranslations('Footer'),
    getSiteSettings(),
  ]);

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <Image
            src="/logo/madar-logo.jpeg"
            alt="Madar Technology"
            width={1080}
            height={400}
            className="h-10 w-auto object-contain"
          />
          <p className="mt-3 text-sm text-brand-navy/70">{tFooter('tagline')}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-brand-navy">{tFooter('quickLinks')}</h3>
          <ul className="space-y-2 text-sm text-brand-navy/80">
            <li>
              <Link href="/products" className="hover:text-brand-sky">
                {tNav('products')}
              </Link>
            </li>
            <li>
              <Link href="/maintenance" className="hover:text-brand-sky">
                {tNav('maintenance')}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-sky">
                {tNav('about')}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-sky">
                {tNav('contact')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-brand-navy">{tNav('contact')}</h3>
          <ul className="space-y-2 text-sm text-brand-navy/80">
            {settings?.phone && <li dir="ltr" className="text-end">{settings.phone}</li>}
            {settings && (settings.addressAr || settings.addressEn) && (
              <li>{pick(settings, 'address', locale)}</li>
            )}
            {settings?.email && <li dir="ltr" className="text-end">{settings.email}</li>}
            {settings?.facebookUrl && (
              <li>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-sky"
                >
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-border px-4 py-4 text-center text-xs text-brand-navy/60">
        © {year} Madar Technology — {tFooter('rights')}
      </div>
    </footer>
  );
}
