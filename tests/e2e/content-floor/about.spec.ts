import { expect, test } from '@playwright/test'

import { mainWordCount } from '../helpers/word-count'

// AdSense review treats pages under this floor as thin content.
const MIN_MAIN_WORDS = 300

test('/about carries at least 300 visible words in <main>', async ({ page }) => {
  await page.goto('/about')

  expect(await mainWordCount(page)).toBeGreaterThanOrEqual(MIN_MAIN_WORDS)
})
