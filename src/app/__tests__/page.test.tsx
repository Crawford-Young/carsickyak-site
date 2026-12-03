import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { copy } from '@/lib/copy'
import { buildProfileJsonLd } from '@/lib/structured-data'
import type { LiveStatus } from '@/lib/twitch'
import type { VideoSummary } from '@/lib/youtube'

// Mock both adapters at the module boundary: page.tsx value-imports them, and
// their real modules transitively reach src/env.ts, which throws under
// happy-dom (the isServer trap). Mocking here keeps the render env-free.
const { getLiveStatusMock, getLatestVideosMock } = vi.hoisted(() => ({
  getLiveStatusMock: vi.fn<() => Promise<LiveStatus>>(),
  getLatestVideosMock: vi.fn<() => Promise<VideoSummary[]>>(),
}))

vi.mock('@/lib/twitch', () => ({ getLiveStatus: getLiveStatusMock }))
vi.mock('@/lib/youtube', () => ({ getLatestVideos: getLatestVideosMock }))

import HomePage, { dynamic, metadata, revalidate } from '@/app/page'

const VIDEO: VideoSummary = {
  videoId: 'abc',
  title: 'Latest upload',
  publishedAt: '2026-07-20T00:00:00Z',
  thumbnailUrl: 'https://i.ytimg.com/vi/abc/hqdefault.jpg',
  url: 'https://www.youtube.com/watch?v=abc',
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('HomePage', () => {
  it('renders the hero, content strip, and teaser from adapter data', async () => {
    getLiveStatusMock.mockResolvedValue({ live: false })
    getLatestVideosMock.mockResolvedValue([VIDEO])

    render(await HomePage())

    expect(screen.getByRole('heading', { level: 1, name: copy.hero.headline })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: copy.homeIntro.heading })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: copy.sections.latestVideos })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: copy.sections.yak2peakTeaser })).toBeInTheDocument()
  })

  it('omits the content strip entirely when the feed is empty', async () => {
    getLiveStatusMock.mockResolvedValue({ live: false })
    getLatestVideosMock.mockResolvedValue([])

    render(await HomePage())

    expect(
      screen.queryByRole('heading', { name: copy.sections.latestVideos }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: copy.sections.yak2peakTeaser })).toBeInTheDocument()
  })

  it('opens the connection to the thumbnail host early', async () => {
    getLiveStatusMock.mockResolvedValue({ live: false })
    getLatestVideosMock.mockResolvedValue([VIDEO])

    render(await HomePage())

    expect(
      document.querySelector('link[rel="preconnect"][href="https://i.ytimg.com"]'),
    ).toBeInTheDocument()
  })

  it('fetches live status and the latest videos', async () => {
    getLiveStatusMock.mockResolvedValue({ live: true })
    getLatestVideosMock.mockResolvedValue([VIDEO])

    await HomePage()

    expect(getLiveStatusMock).toHaveBeenCalledOnce()
    expect(getLatestVideosMock).toHaveBeenCalledOnce()
  })

  it('advertises the bare origin as canonical and og:url', () => {
    expect(metadata.alternates?.canonical).toBe('https://carsickyak.crawfordyoung.dev')
    expect(metadata.openGraph).toMatchObject({
      url: 'https://carsickyak.crawfordyoung.dev',
      title: 'CarsickYak',
      description: copy.meta.home,
    })
  })

  it('publishes no stream schedule in the page description', () => {
    expect(metadata.description).toBeTruthy()
    expect(metadata.description).not.toMatch(/schedule|\d\s?[AP]M\b/i)
  })

  it('renders no stream schedule on the home page', async () => {
    getLiveStatusMock.mockResolvedValue({ live: false })
    getLatestVideosMock.mockResolvedValue([])

    render(await HomePage())

    expect(screen.queryByText(/\d{1,2}:\d{2}\s?[AP]M/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /schedule/i })).not.toBeInTheDocument()
  })

  // force-static keeps the uncached Twitch token POST from making the route
  // dynamic. The window is explicit because a failed token request means no
  // revalidating fetch ever runs, which would otherwise cache "offline" longer.
  it('is prerendered and revalidated every 60 seconds', () => {
    expect(dynamic).toBe('force-static')
    expect(revalidate).toBe(60)
  })

  it('publishes the creator profile as JSON-LD', async () => {
    getLiveStatusMock.mockResolvedValue({ live: false })
    getLatestVideosMock.mockResolvedValue([])

    const { container } = render(await HomePage())

    const script = container.querySelector('script[type="application/ld+json"]')
    expect(JSON.parse(script?.textContent ?? '')).toEqual(buildProfileJsonLd())
  })
})
