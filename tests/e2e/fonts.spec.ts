import { expect, test, type Page } from '@playwright/test'

import { STATIC_ROUTES } from '@/lib/site-routes'

// The brand fonts once registered fine and still never rendered: a theme preset
// redefined the same CSS variables, so the site fell back to Georgia and
// system-ui. Only the computed style plus the loaded face can catch that.
const HEADING_FONT = 'Fraunces'
const BODY_FONT = 'Inter'
const ROUTES = [...STATIC_ROUTES, '/no-such-page'] as const
const THEMES = ['light', 'dark'] as const

/** The first family of an element's computed stack, and whether that face has loaded. */
async function renderedFont(
  page: Page,
  selector: string,
): Promise<{ family: string; loaded: boolean }> {
  return page
    .locator(selector)
    .first()
    .evaluate(async (element) => {
      await document.fonts.ready
      const unquote = (name: string): string => name.trim().replace(/^["']|["']$/g, '')
      const family = unquote(getComputedStyle(element).fontFamily.split(',')[0] ?? '')
      const loaded = [...document.fonts].some(
        (face) => face.status === 'loaded' && unquote(face.family) === family,
      )
      return { family, loaded }
    })
}

for (const route of ROUTES) {
  for (const theme of THEMES) {
    test(`${route} renders the brand fonts in ${theme} theme`, async ({ page }) => {
      await page.addInitScript((seeded) => window.localStorage.setItem('theme', seeded), theme)
      await page.goto(route)

      const heading = await renderedFont(page, 'h1')
      expect(heading.family).toContain(HEADING_FONT)
      expect(heading.loaded).toBe(true)

      const body = await renderedFont(page, 'body')
      expect(body.family).toContain(BODY_FONT)
      expect(body.loaded).toBe(true)
    })
  }
}

// The ui error page renders an h1 with no font class of its own, and nothing in
// the app can trigger it on demand, so a bare h1 stands in for it.
test('an h1 without a font class is still serif', async ({ page }) => {
  await page.goto('/privacy')
  const family = await page.evaluate(() => {
    const heading = document.body.appendChild(document.createElement('h1'))
    return getComputedStyle(heading).fontFamily
  })
  expect(family).toContain(HEADING_FONT)
})
