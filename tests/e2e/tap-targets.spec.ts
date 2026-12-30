import { expect, test, type Locator, type Page } from '@playwright/test'

import { copy } from '@/lib/copy'
import { SOCIALS } from '@/lib/links'

// Links that stand alone, not inside a sentence (WCAG 2.5.8).
const MIN_TARGET_PX = 24
const TOUCH_TARGET_PX = 44
const WIDTHS = [390, 1280] as const

const SOCIAL_LABELS = SOCIALS.map((social) => social.label)
const FOOTER_TEXT_LABELS = [
  copy.footer.attribution,
  copy.footer.privacyLabel,
  copy.footer.contactLabel,
]

function links(scope: Locator, labels: readonly string[]): Locator[] {
  return labels.map((name) => scope.getByRole('link', { name, exact: true }))
}

async function standaloneLinks(page: Page, route: string): Promise<Locator[]> {
  await page.goto(route)
  const footer = links(page.getByRole('contentinfo'), [...SOCIAL_LABELS, ...FOOTER_TEXT_LABELS])
  if (route === '/contact') {
    return [...links(page.getByRole('main'), SOCIAL_LABELS), ...footer]
  }
  return [...links(page.getByRole('main'), [copy.notFound.homeLabel]), ...footer]
}

async function expectRoomyAndApart(targets: readonly Locator[], minimum: number): Promise<void> {
  const boxes = []
  for (const target of targets) {
    const box = await target.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.width, await target.innerText()).toBeGreaterThanOrEqual(minimum)
    expect(box!.height, await target.innerText()).toBeGreaterThanOrEqual(minimum)
    boxes.push(box!)
  }
  for (const [index, a] of boxes.entries()) {
    for (const b of boxes.slice(index + 1)) {
      const overlaps =
        a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
      expect(overlaps, `${JSON.stringify(a)} overlaps ${JSON.stringify(b)}`).toBe(false)
    }
  }
}

for (const route of ['/contact', '/no-such-page']) {
  for (const width of WIDTHS) {
    test(`standalone links on ${route} are at least 24px square at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 })
      await expectRoomyAndApart(await standaloneLinks(page, route), MIN_TARGET_PX)
    })
  }

  for (const width of [390, 768]) {
    test.describe(`on a ${width}px touch screen`, () => {
      test.use({ viewport: { width, height: 844 }, hasTouch: true, isMobile: true })

      test(`standalone links on ${route} are at least 44px square`, async ({ page }) => {
        await expectRoomyAndApart(await standaloneLinks(page, route), TOUCH_TARGET_PX)
      })
    })
  }
}
