import type { Locale } from '@/lib/localized';

/** Builds a wa.me deep link with a prefilled inquiry message. */
export function buildWhatsAppLink(phone: string | null | undefined, productName: string, locale: Locale) {
  const digits = (phone ?? '').replace(/[^\d]/g, '');
  const text =
    locale === 'ar'
      ? `مرحباً، أنا مهتم بـ ${productName} من موقع مدار تكنولوجي`
      : `Hello, I'm interested in ${productName} from the Madar Technology website`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
