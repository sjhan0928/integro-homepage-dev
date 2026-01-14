import type React from "react"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import { PreparingOverlay } from "@/components/preparing";
import {Metadata} from "next";

const inter = Inter({ subsets: ["latin"] })

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ko' }]
}

export const metadata: Metadata = {
    title: "INTEGRO - Professional IT Development Solutions",
    description: "Leading Korean B2B IT development company providing innovative technology solutions",
    keywords: "INTEGRO, IT, B2B, ERP",
    authors: [{ name: "INTEGRO" }],
    generator: 'Next.js',
    applicationName: 'INTEGRO',
    openGraph: {
        type: 'website',
        locale: 'ko_KR',
        title: 'INTEGRO',
        description: 'INTEGRATION FOR GROWS',
        siteName: 'INTEGRO',
        images: [
            {
                url: '/images/logo_icon.png',
                width: 500,
                height: 500,
                alt: 'INTEGRO',
            }
        ],
    },
    icons: {
        icon: [
            { url: '/images/logo_icon.png' }
        ],
        apple: [
            { url: '/images/logo_icon.png' }
        ]
    },
}

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode
    params: { lang: 'en' | 'ko' }
}>) {
    // 비동기 처리가 필요한 경우 먼저 실행
    const resolvedParams = await Promise.resolve(params);
    const lang = resolvedParams?.lang || 'ko';

    // 준비 중 모드 활성화 - 필요에 따라 환경 변수 등으로 제어 가능
    const isPreparingMode = true;

    return (
        <html lang={lang} className="scroll-smooth" suppressHydrationWarning>
        <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}

            {/* 준비 중 오버레이 */}
            {/* {isPreparingMode && <PreparingOverlay lang={lang} />} */}

            <Toaster />
        </ThemeProvider>
        </body>
        </html>
    )
}