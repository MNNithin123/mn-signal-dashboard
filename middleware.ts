import { NextRequest, NextResponse } from 'next/server';

/**
 * Public prospect intake is limited to the enquiry page and its same-origin
 * proxy endpoint. The CRM and all other routes remain behind the Basic Auth
 * gate while the server-side Supabase service key is in use.
 */
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const publicRoutes = ['/', '/links', '/showcase', '/contact', '/enquire', '/api/public-enquiry', '/demos/real-estate'];
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route + '/'));
  if (isPublicRoute) return NextResponse.next();

  const supabaseServerConfigured = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!supabaseServerConfigured) return NextResponse.next();

  const username = process.env.DASHBOARD_USERNAME;
  const password = process.env.DASHBOARD_PASSWORD;

  if (!username || !password) {
    return new NextResponse(
      'Supabase server access is configured, but dashboard protection is incomplete. Set DASHBOARD_USERNAME and DASHBOARD_PASSWORD in Vercel Environment Variables, then redeploy.',
      { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } },
    );
  }

  const authorization = request.headers.get('authorization');
  if (authorization?.startsWith('Basic ')) {
    try {
      const decoded = atob(authorization.slice(6));
      const separator = decoded.indexOf(':');
      const suppliedUsername = separator >= 0 ? decoded.slice(0, separator) : '';
      const suppliedPassword = separator >= 0 ? decoded.slice(separator + 1) : '';
      if (suppliedUsername === username && suppliedPassword === password) {
        const response = NextResponse.next();
        response.headers.set('Cache-Control', 'no-store');
        return response;
      }
    } catch {
      // Invalid credentials fall through to the challenge below.
    }
  }
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="MN Signal Dashboard", charset="UTF-8"', 'Cache-Control': 'no-store' },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
};
