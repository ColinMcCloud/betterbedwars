import { NextResponse } from 'next/server';

export const config = {
  matcher: '/OGbanner.png',
};

export function middleware(request) {
  const userAgent = request.headers.get('user-agent') || '';

  // Serve the 1.91:1 cropped banner to Twitter/X
  if (userAgent.includes('Twitterbot')) {
    return NextResponse.rewrite(new URL('/OGXbanner.png', request.url));
  }

  // Everyone else (Discord, iMessage, browsers) gets the full 1920x1080 banner
  return NextResponse.next();
}
