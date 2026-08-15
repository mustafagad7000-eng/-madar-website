export type Locale = 'ar' | 'en';

export const locales: Locale[] = ['ar', 'en'];
export const defaultLocale: Locale = 'ar';

/** Picks the `${field}Ar` / `${field}En` property off a record for the given locale. */
export function pick<T extends Record<string, unknown>>(
  record: T,
  field: string,
  locale: Locale
): string {
  const key = `${field}${locale === 'ar' ? 'Ar' : 'En'}`;
  const value = record[key];
  return typeof value === 'string' ? value : '';
}

export function formatPrice(
  price: number | null | undefined,
  currency: string,
  locale: Locale
): string {
  if (price == null) {
    return locale === 'ar' ? 'تواصل للسعر' : 'Contact for price';
  }
  // Force Western digits (0-9) even for Arabic — the convention on Egyptian
  // commercial sites, unlike Eastern Arabic-Indic numerals used elsewhere.
  const formatted = new Intl.NumberFormat('en-EG', { numberingSystem: 'latn' }).format(price);
  return locale === 'ar' ? `${formatted} ${currency}` : `${currency} ${formatted}`;
}

/** Splits a newline-delimited features field into a clean list. */
export function splitFeatures(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}
