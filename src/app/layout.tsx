import type { Metadata } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import './globals.css'
import { SiteFooter } from '@/components/chrome/site-footer'
import { SiteNav } from '@/components/chrome/site-nav'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { ADSENSE_ACCOUNT_META } from '@/lib/adsense'
import { copy } from '@/lib/copy'
import { SITE_NAME, SITE_OG_IMAGE, TITLE_TEMPLATE } from '@/lib/page-metadata'
import { SITE_URL } from '@/lib/site-routes'

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
})

const fraunces = Fraunces({
  variable: '--font-serif',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  // Pinned to the constant, not env.NEXT_PUBLIC_APP_URL: that var carried
  // http://localhost:3000 in Vercel, so every deployed page advertised a
  // localhost canonical origin. Same reasoning as src/lib/site-routes.ts —
  // a canonical URL is a published fact about the host, not a per-env knob.
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: TITLE_TEMPLATE,
  },
  description: copy.meta.home,
  // Fallback for routes without their own metadata (e.g. not-found). Every
  // page sets its own og:url and canonical through pageMetadata(), so this
  // block carries no url: inheriting one made every page advertise home.
  openGraph: {
    title: SITE_NAME,
    description: copy.meta.home,
    siteName: SITE_NAME,
    images: [SITE_OG_IMAGE],
    type: 'website',
  },
  other: ADSENSE_ACCOUNT_META,
}

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode
}): React.JSX.Element {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} theme-carsickyak h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col font-sans">
        <link rel="preconnect" href="https://i.ytimg.com" />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <a
            href="#main-content"
            className="bg-background text-foreground focus:ring-ring sr-only rounded-md px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:ring-2 focus:ring-offset-2 focus:outline-none"
          >
            {copy.chrome.skipToContent}
          </a>
          <SiteNav />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
