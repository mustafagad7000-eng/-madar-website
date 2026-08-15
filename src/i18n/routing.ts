import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ar', 'en'],
  defaultLocale: 'ar',
  // Always default to Arabic for new visitors instead of matching the
  // browser's Accept-Language header — Arabic is this site's primary
  // audience. Visitors can still switch manually; their choice is
  // remembered via the locale cookie on subsequent visits.
  localeDetection: false,
});
