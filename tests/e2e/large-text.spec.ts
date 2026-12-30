import { expect, test, type Page } from '@playwright/test'

import { STATIC_ROUTES } from '@/lib/site-routes'

// The browser's own text size, which rem lengths and rem media queries follow.
const DEFAULT_FONT_PX = 16
const LARGE_FONT_PX = [24, 32] as const
const PHONE_WIDTHS = [320, 390] as const
const PHONE_HEIGHT = 800
const SCROLL_PX = 400
// A range's box can stick out of its line by a fraction of a pixel.
const EDGE_TOLERANCE_PX = 1
const PAGES = [...STATIC_ROUTES, '/no-such-page'] as const

async function openWithText(page: Page, path: string, fontPx: number): Promise<void> {
  const session = await page.context().newCDPSession(page)
  await session.send('Page.setFontSizes', { fontSizes: { standard: fontPx } })
  await page.goto(path)
  await expect(page.locator('html')).toHaveCSS('font-size', `${fontPx}px`)
}

/** Visible text that reaches past the side of the screen. */
async function textOffScreen(page: Page): Promise<readonly string[]> {
  return page.evaluate((tolerance) => {
    const screen = document.documentElement.clientWidth
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const outside: string[] = []
    while (walker.nextNode()) {
      const node = walker.currentNode
      const text = node.textContent?.trim() ?? ''
      if (text === '' || !node.parentElement?.checkVisibility()) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      const reaches = [...range.getClientRects()].some(
        (line) => line.right > screen + tolerance || line.left < -tolerance,
      )
      if (reaches) outside.push(text)
    }
    return outside
  }, EDGE_TOLERANCE_PX)
}

for (const width of PHONE_WIDTHS) {
  for (const fontPx of LARGE_FONT_PX) {
    test.describe(`${width}px wide with ${fontPx}px text`, () => {
      test.use({ viewport: { width, height: PHONE_HEIGHT } })

      for (const path of PAGES) {
        test(`${path} keeps its text on the screen`, async ({ page }) => {
          await openWithText(page, path, fontPx)

          expect(await textOffScreen(page)).toEqual([])
          const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
          expect(pageWidth).toBeLessThanOrEqual(width)
        })
      }
    })
  }
}

test.describe('the header on a phone', () => {
  test.use({ viewport: { width: PHONE_WIDTHS[1], height: PHONE_HEIGHT } })

  for (const { fontPx, stays } of [
    { fontPx: DEFAULT_FONT_PX, stays: true },
    { fontPx: LARGE_FONT_PX[1], stays: false },
  ]) {
    test(`${stays ? 'stays in view' : 'scrolls away'} with ${fontPx}px text`, async ({ page }) => {
      await openWithText(page, '/privacy', fontPx)
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), SCROLL_PX)

      const header = page.locator('header')
      if (stays) await expect(header).toBeInViewport()
      else await expect(header).not.toBeInViewport()
    })
  }
})
