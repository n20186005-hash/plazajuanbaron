import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['zh', 'en', 'es'],
  defaultLocale: 'es',
  localePrefix: 'always',
  // Disable Accept-Language negotiation: the crawl report showed Googlebot
  // hitting `/` and being sent to /en. Spanish is the primary market, so `/`
  // must always resolve to /es.
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
