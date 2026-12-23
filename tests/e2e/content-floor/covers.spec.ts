import { expect, test } from '@playwright/test'

import { mainWordCount } from '../helpers/word-count'

const WORD_FLOOR = 300

// E2E runs on placeholder YouTube credentials, so the adapter falls back to an
// empty feed and no cover card or cover note renders. The floor therefore
// rests on standing text alone: the intro, the empty state and the series
// section.
test('/covers carries at least 300 visible words in <main> without the feed', async ({ page }) => {
  await page.goto('/covers')

  expect(await mainWordCount(page)).toBeGreaterThanOrEqual(WORD_FLOOR)
})
