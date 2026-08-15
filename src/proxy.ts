import { NextResponse, type NextRequest } from 'next/server';
import { getIronSession } from 'iron-session';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';
import { sessionOptions, type AdminSessionData } from '@/lib/auth';

const intlMiddleware = createIntlMiddleware(routing);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }

    const response = NextResponse.next();
    const session = await getIronSession<AdminSessionData>(request, response, sessionOptions);

    if (!session.isAdmin) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    return response;
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
