import { expect, test } from '@playwright/test'

import { SITE_URL } from '@/lib/site-routes'
import { SOCIALS } from '@/lib/links'

// Cache headers only mean something on a production build: `next dev` marks
// every response no-store.
test('the home page is served from the prerender with a 60s shared cache', async ({ request }) => {
  const response = await request.get('/')

  expect(response.headers()['cache-control']).toMatch(/^s-maxage=60\b/)
})

test('/api/live is not cacheable', async ({ request }) => {
  const response = await request.get('/api/live')

  expect(response.headers()['cache-control']).toBe('no-store')
})

test('responses do not name the framework', async ({ request }) => {
  const response = await request.get('/')

  expect(response.headers()).not.toHaveProperty('x-powered-by')
})

const PHOTO_ROUTES = [
  { route: '/', photos: 1 },
  { route: '/about', photos: 3 },
] as const

for (const { route, photos } of PHOTO_ROUTES) {
  test(`${route} photos are long-cached under content-hashed urls`, async ({ page, request }) => {
    await page.goto(route)
    const sources = await page
      .locator('#main-content img[src*="cy-photo"]')
      .evaluateAll((images) => images.map((image) => image.getAttribute('src') ?? ''))

    expect(sources).toHaveLength(photos)
    for (const source of sources) {
      expect(source).toContain(encodeURIComponent('/_next/static/media/'))
      const response = await request.get(source)
      expect(response.headers()['cache-control']).toContain('immutable')
    }
  })
}

test('the home page JSON-LD parses and links the social profiles', async ({ page }) => {
  await page.goto('/')
  const raw = await page.locator('script[type="application/ld+json"]').textContent()
  const data: unknown = JSON.parse(raw ?? '')

  expect(data).toMatchObject({
    '@type': 'ProfilePage',
    url: SITE_URL,
    mainEntity: { name: 'CarsickYak', sameAs: SOCIALS.map((social) => social.href) },
  })
})

test('the JSON-LD is there after client navigation too', async ({ page }) => {
  await page.goto('/about')
  await page.getByRole('navigation').first().getByRole('link', { name: 'home' }).click()

  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)
})
