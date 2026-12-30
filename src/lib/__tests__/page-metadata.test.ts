// @vitest-environment node
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { pageMetadata, SITE_NAME, SITE_OG_IMAGE, TITLE_TEMPLATE } from '@/lib/page-metadata'

const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'CarsickYak, carsickyak.crawfordyoung.dev',
}

describe('pageMetadata', () => {
  it('gives the home route the bare origin as canonical and og:url', () => {
    const metadata = pageMetadata({ route: '/', description: 'home description' })

    expect(metadata.alternates).toEqual({ canonical: 'https://carsickyak.crawfordyoung.dev' })
    expect(metadata.openGraph).toEqual({
      title: 'CarsickYak',
      description: 'home description',
      url: 'https://carsickyak.crawfordyoung.dev',
      siteName: 'CarsickYak',
      images: [OG_IMAGE],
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
      images: [OG_IMAGE],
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
    expect(SITE_OG_IMAGE).toEqual(OG_IMAGE)
  })

  it('states the size the OG image file really has', () => {
    // A PNG's width and height are the two big-endian words of its IHDR chunk.
    const png = readFileSync(join(process.cwd(), 'public', SITE_OG_IMAGE.url))

    expect(SITE_OG_IMAGE.width).toBe(png.readUInt32BE(16))
    expect(SITE_OG_IMAGE.height).toBe(png.readUInt32BE(20))
  })
})
