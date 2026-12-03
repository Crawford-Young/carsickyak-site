import { expect, test } from '@playwright/test'

import { STATIC_ROUTES } from '@/lib/site-routes'

// The narrowest phone viewport in common use. Anything wider than the
// viewport here pans the whole page sideways (issue #65: the header laid out
// 482px wide, so every route scrolled horizontally on phones).
const NARROW_VIEWPORT = { width: 320, height: 640 } as const

const THEMES = ['light', 'dark'] as const

test.use({ viewport: NARROW_VIEWPORT })

for (const route of STATIC_ROUTES) {
  for (const theme of THEMES) {
    test(`${route} does not scroll sideways at 320px in ${theme} theme`, async ({ page }) => {
      await page.addInitScript((seeded) => window.localStorage.setItem('theme', seeded), theme)
      await page.goto(route)
      if (theme === 'dark') {
        await expect(page.locator('html')).toHaveClass(/dark/)
      } else {
        await expect(page.locator('html')).not.toHaveClass(/dark/)
      }

      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }))

      expect(scrollWidth).toBeLessThanOrEqual(innerWidth)
    })
  }
}
