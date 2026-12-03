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

// Below sm the header wraps onto two rows: the nav links sit on their own row
// whose right edge must line up with the theme toggle's, and no link may be
// clipped by (or pushed past) the viewport.
const NAV_LABELS = ['home', 'yak2peak', 'about', 'covers'] as const
const PHONE_WIDTHS = [320, 390] as const
const EDGE_TOLERANCE_PX = 1

for (const width of PHONE_WIDTHS) {
  test.describe(`nav at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 } })

    test('shows every nav link unclipped and aligns the row with the toggle', async ({ page }) => {
      await page.goto('/')
      const nav = page.locator('header').getByRole('navigation')

      for (const label of NAV_LABELS) {
        const link = nav.getByRole('link', { name: label, exact: true })
        await expect(link).toBeVisible()
        const box = await link.boundingBox()
        expect(box).not.toBeNull()
        expect(box!.x).toBeGreaterThanOrEqual(0)
        expect(box!.x + box!.width).toBeLessThanOrEqual(width)
      }

      const row = await nav.locator('ul').boundingBox()
      const toggle = await nav.getByRole('button', { name: 'toggle color theme' }).boundingBox()
      expect(row).not.toBeNull()
      expect(toggle).not.toBeNull()
      expect(Math.abs(row!.x + row!.width - (toggle!.x + toggle!.width))).toBeLessThanOrEqual(
        EDGE_TOLERANCE_PX,
      )
    })
  })
}
