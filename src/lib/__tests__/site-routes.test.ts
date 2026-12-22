import { describe, it, expect } from 'vitest'
import { SITE_URL, siteRoutes, buildSitemap, routeUrl } from '@/lib/site-routes'
import { copy } from '@/lib/copy'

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
    const entries = buildSitemap()
    expect(entries[0]).toEqual({ url: 'https://carsickyak.crawfordyoung.dev' })
    expect(entries).toHaveLength(6)
    for (const entry of entries) {
      expect(entry.url.startsWith('https://carsickyak.crawfordyoung.dev')).toBe(true)
      expect(entry.url.endsWith('/')).toBe(false)
    }
  })

  it('dates only the privacy page, the one route with a published content date', () => {
    const dated = buildSitemap().filter((entry) => 'lastModified' in entry)
    expect(dated).toEqual([
      { url: 'https://carsickyak.crawfordyoung.dev/privacy', lastModified: '2026-12-22' },
    ])
  })

  it('keeps that date equal to the effective date printed on the privacy page', () => {
    const [dated] = buildSitemap().filter((entry) => entry.lastModified !== undefined)
    const printed = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date(String(dated?.lastModified)))
    expect(copy.privacy.effectiveDate).toBe(`Effective ${printed}`)
  })
})
