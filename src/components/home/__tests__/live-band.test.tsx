import { act, render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { LiveBand } from '@/components/home/live-band'
import { copy } from '@/lib/copy'
import { TWITCH_CHANNEL_URL } from '@/lib/links'
import type { LiveStatus } from '@/lib/twitch'
import type { VideoSummary } from '@/lib/youtube'

const VIDEO: VideoSummary = {
  videoId: 'abc123',
  title: 'Ranked grind, day 4',
  publishedAt: '2026-07-20T00:00:00Z',
  thumbnailUrl: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg',
  url: 'https://www.youtube.com/watch?v=abc123',
}

const POLL_INTERVAL_MS = 60_000
const LIVE: LiveStatus = { live: true, title: 'Rocket League ranked to Champ' }
const OFFLINE: LiveStatus = { live: false }

function answer(status: LiveStatus): object {
  return { ok: true, json: async () => status }
}

// By default the poll never answers, so a test sees the server-rendered status.
const fetchMock = vi.fn()

beforeEach(() => {
  fetchMock.mockReset().mockReturnValue(new Promise(() => undefined))
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

async function renderPolled(status: LiveStatus): Promise<void> {
  await act(async () => {
    render(<LiveBand status={status} latestVideo={VIDEO} />)
  })
}

function expectLiveBand(): void {
  expect(screen.getByRole('link', { name: copy.live.liveLabel })).toBeInTheDocument()
  expect(screen.getByText('Rocket League ranked to Champ')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: copy.live.watchCta })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: copy.live.latestDropLabel })).not.toBeInTheDocument()
}

function expectOfflineBand(): void {
  expect(screen.getByText(copy.live.offlineLabel)).toBeInTheDocument()
  expect(screen.queryByText('Rocket League ranked to Champ')).not.toBeInTheDocument()
  expect(screen.queryByRole('link', { name: copy.live.watchCta })).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: copy.live.latestDropLabel })).toBeInTheDocument()
}

// The home page is prerendered, so the server status can be hours old: the badge,
// title and links must all follow the polled one.
describe('LiveBand polling', () => {
  it('replaces stale live HTML with the offline band as soon as it mounts', async () => {
    fetchMock.mockResolvedValue(answer(OFFLINE))

    await renderPolled(LIVE)

    expect(fetchMock).toHaveBeenCalledExactlyOnceWith('/api/live')
    expectOfflineBand()
  })

  it('replaces stale offline HTML with the live band', async () => {
    fetchMock.mockResolvedValue(answer(LIVE))

    await renderPolled(OFFLINE)

    expectLiveBand()
  })

  it('polls again every 60s until it unmounts', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
    fetchMock.mockResolvedValueOnce(answer(OFFLINE)).mockResolvedValue(answer(LIVE))
    const { unmount } = render(<LiveBand status={OFFLINE} latestVideo={VIDEO} />)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    })

    expectLiveBand()
    unmount()
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('keeps what is shown when the poll response is not ok', async () => {
    fetchMock.mockResolvedValue({ ok: false })

    await renderPolled(LIVE)

    expectLiveBand()
  })

  it('keeps what is shown when the poll fetch rejects', async () => {
    fetchMock.mockRejectedValue(new Error('network error'))

    await renderPolled(LIVE)

    expectLiveBand()
  })
})

describe('LiveBand', () => {
  it('renders the server status before the first poll answers', () => {
    render(<LiveBand status={{ live: false }} latestVideo={VIDEO} />)

    expect(screen.getByText(copy.live.offlineLabel)).toBeInTheDocument()
  })

  it('when live, gives a prominent watch-now link to Twitch and shows the stream title', () => {
    const status: LiveStatus = {
      live: true,
      title: 'Rocket League ranked to Champ',
      gameName: 'Rocket League',
      startedAt: '2026-07-24T10:00:00Z',
    }

    render(<LiveBand status={status} latestVideo={VIDEO} />)

    const cta = screen.getByRole('link', { name: copy.live.watchCta })
    expect(cta).toHaveAttribute('href', TWITCH_CHANNEL_URL)
    expect(cta).toHaveAttribute('target', '_blank')
    expect(cta).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByText('Rocket League ranked to Champ')).toBeInTheDocument()
  })

  it('when live without a title, still renders the watch-now link', () => {
    render(<LiveBand status={{ live: true }} latestVideo={VIDEO} />)

    expect(screen.getByRole('link', { name: copy.live.watchCta })).toHaveAttribute(
      'href',
      TWITCH_CHANNEL_URL,
    )
    expect(screen.queryByRole('link', { name: VIDEO.title })).not.toBeInTheDocument()
  })

  it('when offline, offers the concise latest-upload link without duplicating the full title', () => {
    render(<LiveBand status={{ live: false }} latestVideo={VIDEO} />)

    const link = screen.getByRole('link', { name: copy.live.latestDropLabel })
    expect(link).toHaveAttribute('href', VIDEO.url)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.queryByText(VIDEO.title)).not.toBeInTheDocument()
  })

  it('when offline with no videos, shows the quiet state without any link', () => {
    render(<LiveBand status={{ live: false }} latestVideo={undefined} />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('has no accessibility violations while live', async () => {
    const { container } = render(
      <LiveBand
        status={{ live: true, title: 'live now', gameName: 'Rocket League', startedAt: 's' }}
        latestVideo={VIDEO}
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations while offline', async () => {
    const { container } = render(<LiveBand status={{ live: false }} latestVideo={VIDEO} />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
