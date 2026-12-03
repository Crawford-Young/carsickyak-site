import { describe, expect, it } from 'vitest'

import { pageMetadata, SITE_NAME, SITE_OG_IMAGE, TITLE_TEMPLATE } from '@/lib/page-metadata'

describe('pageMetadata', () => {
  it('gives the home route the bare origin as canonical and og:url', () => {
    const metadata = pageMetadata({ route: '/', description: 'home description' })

    expect(metadata.alternates).toEqual({ canonical: 'https://carsickyak.crawfordyoung.dev' })
    expect(metadata.openGraph).toEqual({
      title: 'CarsickYak',
      description: 'home description',
      url: 'https://carsickyak.crawfordyoung.dev',
      siteName: 'CarsickYak',
      images: ['/og.png'],
      type: 'website',
    })
  })

  it('leaves the home title to the root layout default', () => {
    const metadata = pageMetadata({ route: '/', description: 'home description' })

    expect(metadata).not.toHaveProperty('title')
    expect(metadata.description).toBe('home description')
  })

  it('gives a sub-page its own canonical and a full openGraph block', () => {
    const metadata = pageMetadata({ route: '/covers', title: 'covers', description: 'covers desc' })

    expect(metadata.title).toBe('covers')
    expect(metadata.description).toBe('covers desc')
    expect(metadata.alternates).toEqual({
      canonical: 'https://carsickyak.crawfordyoung.dev/covers',
    })
    // A page-level openGraph replaces the layout's wholesale (Next merges
    // metadata shallowly), so every field the layout set must be restated.
    expect(metadata.openGraph).toEqual({
      title: 'covers · CarsickYak',
      description: 'covers desc',
      url: 'https://carsickyak.crawfordyoung.dev/covers',
      siteName: 'CarsickYak',
      images: ['/og.png'],
      type: 'website',
    })
  })

  it('builds og:title with the same template the layout applies to page titles', () => {
    const template = TITLE_TEMPLATE.replace('%s', 'about')
    const metadata = pageMetadata({ route: '/about', title: 'about', description: 'd' })

    expect(template).toBe('about · CarsickYak')
    expect(metadata.openGraph?.title).toBe(template)
  })

  it('exports the shared site name and OG image for the root layout', () => {
    expect(SITE_NAME).toBe('CarsickYak')
    expect(SITE_OG_IMAGE).toBe('/og.png')
  })
})
