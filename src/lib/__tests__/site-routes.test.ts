import { describe, it, expect } from 'vitest'
import { SITE_URL, siteRoutes, buildSitemap, routeUrl } from '@/lib/site-routes'

describe('site-routes', () => {
  it('points at the carsickyak subdomain', () => {
    expect(SITE_URL).toBe('https://carsickyak.crawfordyoung.dev')
  })

  it('lists every public route', () => {
    expect(siteRoutes()).toEqual(['/', '/about', '/covers', '/yak2peak', '/privacy', '/contact'])
  })

  it('resolves a route to its absolute url, the root to the bare origin', () => {
    expect(routeUrl('/')).toBe('https://carsickyak.crawfordyoung.dev')
    expect(routeUrl('/yak2peak')).toBe('https://carsickyak.crawfordyoung.dev/yak2peak')
  })

  it('builds absolute urls with no trailing slash on the root', () => {
    const now = new Date('2026-07-28T00:00:00.000Z')
    const entries = buildSitemap(now)
    expect(entries[0]).toEqual({ url: 'https://carsickyak.crawfordyoung.dev', lastModified: now })
    expect(entries).toHaveLength(6)
    for (const entry of entries) {
      expect(entry.url.startsWith('https://carsickyak.crawfordyoung.dev')).toBe(true)
      expect(entry.url.endsWith('/')).toBe(false)
    }
  })
})
