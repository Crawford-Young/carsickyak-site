import { expect, test } from '@playwright/test'

import { mainWordCount } from '../helpers/word-count'

// AdSense review floor: the page must carry real prose, not just the ladder.
const MIN_WORDS = 300

test('/yak2peak carries at least the content-floor word count in <main>', async ({ page }) => {
  await page.goto('/yak2peak')

  expect(await mainWordCount(page)).toBeGreaterThanOrEqual(MIN_WORDS)
})
