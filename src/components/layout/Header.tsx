import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getSiteSettings } from '@/lib/data';
import type { Locale } from '@/lib/localized';
import LanguageSwitcher from './LanguageSwitcher';

export default async function Header({ locale }: { locale: Locale }) {
  const [t, settings] = await Promise.all([getTranslations('Nav'), getSiteSettings()]);

  const navItems = [
    { href: '/', label: t('home') },
    { href: '/products', label: t('products') },
    { href: '/maintenance', label: t('maintenance') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/logo/madar-logo.jpeg"
            alt="Madar Technology"
            width={1080}
            height={400}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-brand-navy md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-brand-sky">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher locale={locale} pathname="/" />
          {settings?.phone && (
            <a
              href={`tel:${settings.phone.replace(/\s/g, '')}`}
              className="rounded-full bg-brand-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-navy-light"
            >
              {t('callUs')}
            </a>
          )}
        </div>

        {/* Mobile menu toggle — CSS-only, no client JS needed */}
        <input type="checkbox" id="mobile-nav-toggle" className="peer hidden" />
        <label
          htmlFor="mobile-nav-toggle"
          aria-label="Menu"
          className="flex cursor-pointer flex-col gap-1.5 p-2 md:hidden"
        >
          <span className="h-0.5 w-6 bg-brand-navy" />
          <span className="h-0.5 w-6 bg-brand-navy" />
          <span className="h-0.5 w-6 bg-brand-navy" />
        </label>

        <div className="fixed inset-x-0 top-[57px] hidden max-h-[calc(100vh-57px)] flex-col gap-1 overflow-y-auto border-b border-brand-border bg-white p-4 peer-checked:flex md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-brand-navy hover:bg-brand-surface"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex items-center justify-between gap-3 px-3">
            <LanguageSwitcher locale={locale} pathname="/" />
            {settings?.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s/g, '')}`}
                className="rounded-full bg-brand-navy px-4 py-2 text-sm font-medium text-white"
              >
                {t('callUs')}
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
