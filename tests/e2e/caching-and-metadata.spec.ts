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

  expect(response.headers()['cache-control'] ?? '').not.toContain('s-maxage')
})

test('responses do not name the framework', async ({ request }) => {
  const response = await request.get('/')

  expect(response.headers()).not.toHaveProperty('x-powered-by')
})

test('site photos are served long-cached under content-hashed urls', async ({ page, request }) => {
  await page.goto('/about')
  const sources = await page
    .locator('#main-content img')
    .evaluateAll((images) => images.map((image) => image.getAttribute('src') ?? ''))

  expect(sources).toHaveLength(3)
  for (const source of sources) {
    expect(source).toContain(encodeURIComponent('/_next/static/media/'))
    const response = await request.get(source)
    expect(response.headers()['cache-control']).toContain('immutable')
  }
})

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

// React warns about <script> elements it renders on the client, which a server
// render never shows: arrive at `/` by client navigation too.
test('the JSON-LD script raises no CSP or React errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    const text = message.text()
    // Vercel's analytics scripts only exist on Vercel; a local server 404s them.
    if (text.includes('/_vercel/') || message.type() !== 'error') return
    if (/script|content security policy/i.test(text)) errors.push(text)
  })

  await page.goto('/about')
  await page.getByRole('navigation').first().getByRole('link', { name: 'home' }).click()
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)

  expect(errors).toEqual([])
})
