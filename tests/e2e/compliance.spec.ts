import { expect, test } from '@playwright/test'

import { SITE_URL, STATIC_ROUTES } from '@/lib/site-routes'

const PUBLISHER_LINE = 'google.com, pub-4628379278051632, DIRECT, f08c47fec0942fa0'
const ADSENSE_ACCOUNT_TAG =
  /<meta name="google-adsense-account" content="ca-pub-4628379278051632"\s*\/?>/

test('ads.txt serves the publisher line as plain text', async ({ request }) => {
  const response = await request.get('/ads.txt')
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('text/plain')
  expect(await response.text()).toContain(PUBLISHER_LINE)
})

test('robots.txt is served and references the sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt')
  expect(response.status()).toBe(200)
  expect(await response.text()).toContain('Sitemap:')
})

test('sitemap.xml is served and lists the privacy page', async ({ request }) => {
  const response = await request.get('/sitemap.xml')
  expect(response.status()).toBe(200)
  expect(await response.text()).toContain('/privacy')
})

test('privacy page is reachable', async ({ page }) => {
  await page.goto('/privacy')
  await expect(page.getByRole('heading', { name: /privacy policy/i, level: 1 })).toBeVisible()
})

test('the privacy page is reachable from the footer, not just by url', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('contentinfo').getByRole('link', { name: 'privacy', exact: true }).click()
  await expect(page).toHaveURL('/privacy')
})

test('the contact page is reachable from the footer', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('contentinfo').getByRole('link', { name: 'contact', exact: true }).click()
  await expect(page).toHaveURL('/contact')
  await expect(page.getByRole('heading', { name: 'contact', level: 1 })).toBeVisible()
})

// Vercel held NEXT_PUBLIC_APP_URL=http://localhost:3000 in production, so every
// deployed page advertised og:url http://localhost:3000 — invisible to every
// gate, since locally that value is correct. metadataBase is pinned to SITE_URL
// for the same reason the sitemap is; this asserts it can never regress to a
// localhost origin.
test('canonical metadata advertises the production origin, not localhost', async ({ page }) => {
  await page.goto('/')
  const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content')
  expect(ogUrl).toBe(SITE_URL)
})

// AdSense site verification reads the served HTML, not a rendered DOM, so the
// tag must be in the raw response's <head> — request.get, not page.goto.
for (const route of STATIC_ROUTES) {
  test(`${route} head carries the AdSense account meta tag in its raw HTML`, async ({
    request,
  }) => {
    const response = await request.get(route)
    expect(response.status()).toBe(200)
    const html = await response.text()
    const headEnd = html.indexOf('</head>')
    expect(headEnd).toBeGreaterThan(-1)
    expect(html.slice(0, headEnd)).toMatch(ADSENSE_ACCOUNT_TAG)
  })
}

// The privacy page says only home and covers contact Google, and a preconnect
// alone shows Google the visitor's IP.
const THUMBNAIL_ROUTES: readonly string[] = ['/', '/covers']
for (const route of STATIC_ROUTES) {
  const connects = THUMBNAIL_ROUTES.includes(route)
  test(`${route} ${connects ? 'names' : 'never names'} the YouTube image host in its HTML`, async ({
    request,
  }) => {
    const html = await (await request.get(route)).text()
    expect(html.includes('https://i.ytimg.com')).toBe(connects)
  })
}

// Next merges metadata shallowly, so before each page restated its own
// openGraph every route inherited the layout's og:url and advertised the home
// page. Expected urls follow buildSitemap: the root is the bare origin.
for (const route of STATIC_ROUTES) {
  test(`${route} advertises its own url as og:url and canonical`, async ({ page }) => {
    const expected = route === '/' ? SITE_URL : `${SITE_URL}${route}`
    await page.goto(route)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', expected)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', expected)
  })
}

test('the 404 page does not advertise any url as its own', async ({ page }) => {
  await page.goto('/definitely-not-a-real-page')
  await expect(page.locator('meta[property="og:url"]')).toHaveCount(0)
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
})

test('unknown paths return a real 404 status', async ({ request }) => {
  expect((await request.get('/definitely-not-a-real-page')).status()).toBe(404)
})

// Without the size, some apps show a small preview or none the first time.
for (const route of STATIC_ROUTES) {
  test(`${route} states the size and alt text of its sharing picture`, async ({ page }) => {
    await page.goto(route)
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200')
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630')
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      'content',
      'CarsickYak, carsickyak.crawfordyoung.dev',
    )
  })
}
