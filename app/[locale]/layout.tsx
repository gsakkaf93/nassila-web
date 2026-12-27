import { Aref_Ruqaa, EB_Garamond, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Markazi_Text } from 'next/font/google'
import localFont from 'next/font/local'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Providers } from '@/components/theme-provider'
import { routing, type Locale } from '@/i18n/routing'
import { THEME_COOKIE, themeClassFromCookie } from '@/lib/theme'
import '../globals.css'

const ibmPlex = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ibm-plex',
  weight: ['400', '500', '600'],
})

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-ibm-plex-arabic',
  weight: ['400', '500', '600'],
})

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-eb-garamond',
  weight: ['400', '500', '600', '700'],
})

const markaziText = Markazi_Text({
  subsets: ['arabic', 'latin'],
  variable: '--font-markazi',
  weight: ['400', '500', '600', '700'],
})

const nebrasSerif = localFont({
  src: [
    { path: '../fonts/NebrasSerif-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/NebrasSerif-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/NebrasSerif-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/NebrasSerif-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-nebras',
  display: 'swap',
})

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic', 'latin'],
  variable: '--font-aref-ruqaa',
  weight: ['400', '700'],
})

type Props = {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nassila-web.vercel.app'
  return {
    metadataBase: new URL(base),
    title: t('title'),
    description: t('description'),
    icons: {
      icon: '/favicon.png',
      apple: '/favicon.png',
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      images: ['/og-image.png'],
    },
    alternates: {
      languages: {
        en: '/en',
        ar: '/ar',
      },
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!routing.locales.includes(locale as Locale)) notFound()

  setRequestLocale(locale)
  const messages = await getMessages()
  const dir = locale === 'ar' ? 'rtl' : 'ltr'
  const themeCookie = (await cookies()).get(THEME_COOKIE)?.value
  const themeClass = themeClassFromCookie(themeCookie)

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${ibmPlex.variable} ${ibmPlexArabic.variable} ${ebGaramond.variable} ${markaziText.variable} ${nebrasSerif.variable} ${arefRuqaa.variable} h-full${themeClass ? ` ${themeClass}` : ''}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col antialiased"
        style={{
          fontFamily:
            locale === 'ar'
              ? 'var(--font-ibm-plex-arabic), var(--font-ibm-plex), sans-serif'
              : 'var(--font-ibm-plex), sans-serif',
        }}
      >
        <Providers>
          <NextIntlClientProvider messages={messages}>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  )
}
