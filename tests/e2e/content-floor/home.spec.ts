import { expect, test } from '@playwright/test'

import { mainWordCount } from '../helpers/word-count'

// AdSense thin-content floor. The e2e server runs on dummy credentials, so the
// adapters return their fallbacks (no video strip, no stream title) — the
// standing prose alone has to carry the page past the floor.
const MIN_MAIN_WORDS = 300

test('home page main content carries at least the word floor', async ({ page }) => {
  await page.goto('/')

  expect(await mainWordCount(page)).toBeGreaterThanOrEqual(MIN_MAIN_WORDS)
})
