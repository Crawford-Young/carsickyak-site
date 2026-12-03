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

export function buildSitemap(lastModified: Date): MetadataRoute.Sitemap {
  return siteRoutes().map((route) => ({
    url: routeUrl(route),
    lastModified,
  }))
}
