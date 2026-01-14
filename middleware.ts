import { NextResponse, NextRequest } from "next/server";

let locales = ['en', 'ko']

function getLocale(request: NextRequest): string {
    const acceptLanguage = request.headers.get('accept-language');
    if (!acceptLanguage) return 'en'; // 기본 로케일 설정

    const preferredLocales = acceptLanguage
        .split(',')
        .map((lang: string) => lang.split(';')[0].trim());

    return preferredLocales.find((locale: string) => locales.includes(locale)) || 'en';
}

export function middleware(request: NextRequest): NextResponse {
    // Check if there is any supported locale in the pathname
    const { pathname } = request.nextUrl
    const pathnameHasLocale = locales.some(
        (locale: string) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    )

    if (pathnameHasLocale) return NextResponse.next(); // 수정된 부분

    // Redirect if there is no locale
    const locale = getLocale(request)
    request.nextUrl.pathname = `/${locale}${pathname}`

    return NextResponse.redirect(request.nextUrl)
}

export const config = {
    matcher: ['/((?!api|_next|locales|favicon.ico|images).*)'],
}