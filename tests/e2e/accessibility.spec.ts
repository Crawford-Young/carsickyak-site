import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Every user-facing page is scanned in both themes. Both themes are seeded
// explicitly via next-themes' localStorage key before load, so this spec
// stays correct regardless of the app's default theme. RSC content is
// state-dependent (dummy-cred fallbacks under the Playwright web server) —
// the scan covers whatever renders, which is the correct surface.
const PAGE_PATHS = ['/', '/yak2peak', '/about', '/covers', '/privacy', '/contact'] as const

for (const path of PAGE_PATHS) {
  test(`has no axe violations on ${path} in light theme`, async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem('theme', 'light'))
    await page.goto(path)
    await expect(page.locator('html')).not.toHaveClass(/dark/)

    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })

  test(`has no axe violations on ${path} in dark theme`, async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem('theme', 'dark'))
    await page.goto(path)
    await expect(page.locator('html')).toHaveClass(/dark/)

    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })
}

// The suite above runs at the desktop default; the header wraps onto two rows
// below sm, so the phone layout gets its own sweep in both themes.
const MOBILE_VIEWPORT = { width: 375, height: 800 } as const

test.describe('at a phone viewport', () => {
  test.use({ viewport: MOBILE_VIEWPORT })

  for (const path of PAGE_PATHS) {
    for (const theme of ['light', 'dark'] as const) {
      test(`has no axe violations on ${path} in ${theme} theme at 375px`, async ({ page }) => {
        await page.addInitScript((seeded) => window.localStorage.setItem('theme', seeded), theme)
        await page.goto(path)
        if (theme === 'dark') {
          await expect(page.locator('html')).toHaveClass(/dark/)
        } else {
          await expect(page.locator('html')).not.toHaveClass(/dark/)
        }

        const results = await new AxeBuilder({ page }).analyze()

        expect(results.violations).toEqual([])
      })
    }
  }
})
