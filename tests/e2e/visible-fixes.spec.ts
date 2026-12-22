import { expect, test, type Page } from '@playwright/test'

import { copy } from '@/lib/copy'
import { TITLE_TEMPLATE } from '@/lib/page-metadata'

const PHONE = { width: 390, height: 844 } as const
const TABLET = { width: 768, height: 1024 } as const
const DESKTOP = { width: 1280, height: 800 } as const

const LONG_TITLE =
  'A very long folk cover title that keeps going well past the second line of its card, '.repeat(3)
const CLAMPED_LINES = 2

// The cards come from tests/e2e/fixtures/youtube-feed.cjs.
for (const viewport of [PHONE, TABLET]) {
  for (const route of ['/', '/covers']) {
    test(`a long video title on ${route} shows two lines and no more at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport)
      await page.route('https://i.ytimg.com/**', (request) => request.abort())
      // Editing the text before hydration finishes would trip a mismatch.
      await page.goto(route, { waitUntil: 'networkidle' })
      const title = page.locator('article p').first()

      const { height, lineHeight, lines } = await title.evaluate((element, text) => {
        element.textContent = text
        const computed = parseFloat(getComputedStyle(element).lineHeight)
        return {
          height: element.getBoundingClientRect().height,
          lineHeight: computed,
          lines: element.scrollHeight / computed,
        }
      }, LONG_TITLE)

      expect(lines).toBeGreaterThanOrEqual(4)
      expect(height).toBeLessThanOrEqual(CLAMPED_LINES * lineHeight + 1)
    })
  }
}

const BRAND = copy.nav.brand
const LINKS = copy.nav.links.map((link) => link.label)
const TOGGLE = copy.themeToggle.label
const PHONE_ORDER = [BRAND, TOGGLE, ...LINKS]
const DESKTOP_ORDER = [BRAND, ...LINKS, TOGGLE]

/** Header controls, named, in the order Tab reaches them. */
async function tabOrder(page: Page): Promise<string[]> {
  await page.locator('header a').first().focus()
  const names: string[] = []
  for (let step = 0; step < DESKTOP_ORDER.length; step++) {
    names.push(
      await page.evaluate(() => {
        const active = document.activeElement
        return active?.getAttribute('aria-label') ?? active?.textContent ?? ''
      }),
    )
    await page.keyboard.press('Tab')
  }
  return names
}

/** Header controls, named, in reading order: row by row, then left to right. */
async function visualOrder(page: Page): Promise<string[]> {
  return page.locator('header').evaluate((header) =>
    [...header.querySelectorAll('a, button')]
      .map((control) => {
        const box = control.getBoundingClientRect()
        return {
          name: control.getAttribute('aria-label') ?? control.textContent ?? '',
          middle: box.y + box.height / 2,
          left: box.x,
        }
      })
      .sort((a, b) => (Math.abs(a.middle - b.middle) > 10 ? a.middle - b.middle : a.left - b.left))
      .map((control) => control.name),
  )
}

async function expectHeaderOrder(page: Page, order: readonly string[]): Promise<void> {
  // Retried: the phone order is applied on hydration.
  await expect(async () => {
    expect(await visualOrder(page)).toEqual(order)
    expect(await tabOrder(page)).toEqual(order)
  }).toPass()
}

test('header focus order matches what is shown, on phones and on desktop', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.goto('/about')
  await expectHeaderOrder(page, PHONE_ORDER)

  await page.setViewportSize(DESKTOP)
  await expectHeaderOrder(page, DESKTOP_ORDER)

  await page.setViewportSize(PHONE)
  await expectHeaderOrder(page, PHONE_ORDER)
})

test('the 404 page has its own tab title, keeps its status and stays unindexed', async ({
  page,
}) => {
  const response = await page.goto('/no-such-page')

  expect(response?.status()).toBe(404)
  await expect(page).toHaveTitle(TITLE_TEMPLATE.replace('%s', copy.notFound.pageTitle))
  await expect(page.locator('meta[name="robots"][content="noindex"]')).not.toHaveCount(0)
})

for (const scheme of ['light', 'dark'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`forced colors (${scheme} palette, ${theme} theme) show only the system-colored mark`, async ({
      page,
    }) => {
      await page.emulateMedia({ forcedColors: 'active', colorScheme: scheme })
      await page.addInitScript((seeded) => window.localStorage.setItem('theme', seeded), theme)
      await page.goto('/about')

      const brand = page.locator('header a').first()
      await expect(brand.locator('img:visible')).toHaveCount(0)
      await expect(brand.locator('span[aria-hidden="true"]')).toBeVisible()
    })
  }
}
