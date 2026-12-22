import { expect, test } from '@playwright/test'

import { copy } from '@/lib/copy'

const POLL_INTERVAL_MS = 60_000
const POLL_ADVANCE_MS = POLL_INTERVAL_MS + 1_000

declare global {
  interface Window {
    livePollArmed?: boolean
  }
}

test('GET /api/live responds 200 with a LiveStatus payload', async ({ request }) => {
  const res = await request.get('/api/live')

  expect(res.status()).toBe(200)
  const body: unknown = await res.json()
  expect(body).toMatchObject({ live: expect.any(Boolean) })
})

test('the badge renders a live-or-offline state on first paint', async ({ page }) => {
  await page.goto('/')

  // State-agnostic: the server-rendered badge shows one of the two labels
  // depending on real live status, which the spec cannot control.
  await expect(
    page.getByText(copy.live.liveLabel).or(page.getByText(copy.live.offlineLabel)),
  ).toBeVisible()
})

// /api/live is the client polling island's endpoint — the only route this suite
// mocks. Server-side RSC fetches are unreachable by page.route, so the initial
// paint stays un-mocked; only the poll-driven flip is driven here.
test('polls /api/live and flips to the live label', async ({ page }) => {
  await page.clock.install()
  // Registered after install(), so this wraps the clock's fake setInterval and
  // flags the moment the badge's poll interval is scheduled.
  await page.addInitScript((pollMs) => {
    const schedule = window.setInterval
    window.setInterval = ((handler: TimerHandler, timeout?: number, ...args: unknown[]) => {
      if (timeout === pollMs) window.livePollArmed = true
      return schedule(handler, timeout, ...args)
    }) as typeof window.setInterval
  }, POLL_INTERVAL_MS)
  // The badge also polls on mount, so the stream "starts" only after that first
  // answer: the flip below can then only come from the interval.
  let streaming = false
  await page.route('**/api/live', async (route) => {
    await route.fulfill({
      json: streaming
        ? {
            live: true,
            title: 'Live now',
            gameName: 'Just Chatting',
            startedAt: '2026-07-24T10:00:00Z',
          }
        : { live: false },
    })
  })

  const mountPoll = page.waitForResponse('**/api/live')
  await page.goto('/')
  await mountPoll
  await expect(page.getByText(copy.live.offlineLabel)).toBeVisible()
  // The offline label is server-rendered, so seeing it says nothing about
  // hydration. Advance only once the poll interval exists: runFor() yields
  // between fake timers, so a badge hydrating mid-advance schedules its first
  // poll past the window and the flip never happens (#62).
  await expect.poll(() => page.evaluate(() => window.livePollArmed)).toBe(true)
  streaming = true
  await page.clock.runFor(POLL_ADVANCE_MS)

  await expect(page.getByText(copy.live.liveLabel).first()).toBeVisible()
})
