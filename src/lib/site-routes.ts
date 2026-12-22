import type { MetadataRoute } from 'next'

export const SITE_URL = 'https://carsickyak.crawfordyoung.dev'

export const STATIC_ROUTES: readonly string[] = [
  '/',
  '/about',
  '/covers',
  '/yak2peak',
  '/privacy',
  '/contact',
]

export function siteRoutes(): readonly string[] {
  return STATIC_ROUTES
}

/** Absolute url for a route; the root is the bare origin, with no trailing slash. */
export function routeUrl(route: string): string {
  return route === '/' ? SITE_URL : `${SITE_URL}${route}`
}

// Only routes with a true content date get a `lastmod`; a build time says
// nothing to a crawler. Matches `copy.privacy.effectiveDate` (unit-tested).
const CONTENT_DATES: Readonly<Record<string, string>> = { '/privacy': '2026-12-22' }

export function buildSitemap(): MetadataRoute.Sitemap {
  return siteRoutes().map((route) => {
    const lastModified = CONTENT_DATES[route]
    return { url: routeUrl(route), ...(lastModified === undefined ? {} : { lastModified }) }
  })
}
