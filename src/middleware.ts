import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextResponse, type NextRequest } from 'next/server';

const CANONICAL_HOST = 'www.plazajuanbaron.com';
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

/**
 * Canonicalisation (P0 from the SEO audit):
 * 1. any host that is not www.plazajuanbaron.com → 308 to www
 * 2. plain http → 308 to https
 * Everything else is handed to the next-intl middleware, which (with
 * localeDetection disabled) sends `/` to the Spanish version (/es).
 */
export default function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const proto = request.headers.get('x-forwarded-proto');

  if (host && host !== CANONICAL_HOST) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, CANONICAL_ORIGIN);
    return NextResponse.redirect(url, 308);
  }

  if (proto === 'http') {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, CANONICAL_ORIGIN);
    return NextResponse.redirect(url, 308);
  }

  return createMiddleware(routing)(request);
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
