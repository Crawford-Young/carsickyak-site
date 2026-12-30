import { expect, test } from '@playwright/test'

test('a photo is served as AVIF to a browser that accepts it', async ({ page, request }) => {
  await page.goto('/about')
  const src = await page.locator('main img').first().getAttribute('src')
  const response = await request.get(src ?? '', { headers: { Accept: 'image/avif,image/webp' } })

  expect(response.headers()['content-type']).toBe('image/avif')
})
