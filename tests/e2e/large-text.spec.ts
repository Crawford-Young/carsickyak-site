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

/** Words in headings and the menu that break in the middle. */
async function splitWords(page: Page): Promise<readonly string[]> {
  return page.locator('h1, h2, h3, header a').evaluateAll((elements) =>
    elements.flatMap((element) => {
      const split: string[] = []
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const node = walker.currentNode
        for (const word of (node.textContent ?? '').matchAll(/[^\s-]+/g)) {
          const range = document.createRange()
          range.setStart(node, word.index)
          range.setEnd(node, word.index + word[0].length)
          const lines = new Set([...range.getClientRects()].map((line) => Math.round(line.top)))
          if (lines.size > 1) split.push(word[0])
        }
      }
      return split
    }),
  )
}

for (const width of PHONE_WIDTHS) {
  for (const fontPx of LARGE_FONT_PX) {
    test.describe(`${width}px wide with ${fontPx}px text`, () => {
      test.use({ viewport: { width, height: PHONE_HEIGHT } })

      for (const path of PAGES) {
        test(`${path} keeps its text on the screen and its headings whole`, async ({ page }) => {
          await openWithText(page, path, fontPx)

          expect(await textOffScreen(page)).toEqual([])
          expect(await splitWords(page)).toEqual([])
          const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
          expect(pageWidth).toBeLessThanOrEqual(width)
        })
      }
    })
  }
}

test.describe('the header on a phone', () => {
  for (const { width, height, fontPx, stays } of [
    { width: 320, height: 480, fontPx: DEFAULT_FONT_PX, stays: true },
    { width: 390, height: 844, fontPx: DEFAULT_FONT_PX, stays: true },
    { width: 568, height: 320, fontPx: DEFAULT_FONT_PX, stays: true },
    { width: 440, height: 956, fontPx: LARGE_FONT_PX[0], stays: false },
    { width: 844, height: 340, fontPx: LARGE_FONT_PX[0], stays: false },
    { width: 390, height: 844, fontPx: LARGE_FONT_PX[1], stays: false },
  ]) {
    const behaviour = stays ? 'stays in view' : 'scrolls away'
    test(`${behaviour} at ${width}x${height} with ${fontPx}px text`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await openWithText(page, '/privacy', fontPx)
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), SCROLL_PX)

      const header = page.locator('header')
      if (stays) await expect(header).toBeInViewport()
      else await expect(header).not.toBeInViewport()
    })
  }
})

test('"Skip to content" leaves the page title below the header on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 })
  await page.goto('/contact')
  await page.getByRole('link', { name: 'Skip to content' }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#/)

  const header = (await page.locator('header').boundingBox())!
  const title = (await page.getByRole('heading', { level: 1 }).boundingBox())!
  expect(title.y).toBeGreaterThanOrEqual(header.y + header.height)
})
