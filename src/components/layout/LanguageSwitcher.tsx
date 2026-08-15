import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/lib/localized';

const labels: Record<Locale, string> = { ar: 'العربية', en: 'English' };

export default function LanguageSwitcher({
  locale,
  pathname,
}: {
  locale: Locale;
  pathname: string;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-brand-border bg-white p-1 text-sm">
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          className={
            'rounded-full px-3 py-1 transition-colors ' +
            (l === locale ? 'bg-brand-navy text-white' : 'text-brand-navy hover:bg-brand-surface')
          }
        >
          {labels[l as Locale]}
        </Link>
      ))}
    </div>
  );
}
