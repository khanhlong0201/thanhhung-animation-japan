import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Define protected routes
  const isProtectedRoute = path.startsWith('/admin') && path !== '/admin/login';
  const isLoginPage = path === '/admin/login';
  
  const token = request.cookies.get('admin_token')?.value;

  // 1. Redirect to login if trying to access protected route without token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  // 2. Redirect to dashboard if trying to access login page while already authenticated
  if (isLoginPage && token) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
