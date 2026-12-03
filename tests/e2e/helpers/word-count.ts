import type { Page } from '@playwright/test'

const WORD_PATTERN = /[\p{L}\p{N}'’]+/gu

export async function mainWordCount(page: Page): Promise<number> {
  const text = await page.locator('main').innerText()
  return text.match(WORD_PATTERN)?.length ?? 0
}
