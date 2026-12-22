import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { copy } from '@/lib/copy'
import { YOUTUBE_CHANNEL_URL } from '@/lib/links'
import type { CoverVideosResult, VideoSummary } from '@/lib/youtube'

// Mock the adapter at the module boundary: page.tsx value-imports it, and its
// real module transitively reaches src/env.ts, which throws under happy-dom
// (the isServer trap). Mocking here keeps the render env-free.
const { getCoverVideosMock } = vi.hoisted(() => ({
  getCoverVideosMock: vi.fn<() => Promise<CoverVideosResult>>(),
}))

vi.mock('@/lib/youtube', () => ({ getCoverVideos: getCoverVideosMock }))

import CoversPage, { metadata } from '@/app/covers/page'

const VIDEO: VideoSummary = {
  videoId: 'cov1',
  title: 'Cover of a folk song',
  publishedAt: '2026-07-20T00:00:00Z',
  thumbnailUrl: 'https://i.ytimg.com/vi/cov1/hqdefault.jpg',
  url: 'https://www.youtube.com/watch?v=cov1',
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('CoversPage', () => {
  it('renders the page title and gated intro line', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [VIDEO] })

    render(await CoversPage())

    expect(
      screen.getByRole('heading', { level: 1, name: copy.covers.pageTitle }),
    ).toBeInTheDocument()
    expect(screen.getByText(copy.covers.intro)).toBeInTheDocument()
  })

  it('opens the connection to the thumbnail host early', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [VIDEO] })

    render(await CoversPage())

    expect(
      document.querySelector('link[rel="preconnect"][href="https://i.ytimg.com"]'),
    ).toBeInTheDocument()
  })

  it.each([
    ['populated', [VIDEO]],
    ['empty', []],
  ])('always renders the standing paragraph above the grid (%s feed)', async (_, videos) => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos })

    render(await CoversPage())

    expect(
      screen.getByText(
        'Folk covers. Each one opens the full video on YouTube, where the rest of the channel lives too.',
      ),
    ).toBeInTheDocument()
  })

  it('renders the series section with its heading and every paragraph', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [VIDEO] })

    render(await CoversPage())

    const heading = screen.getByRole('heading', {
      level: 2,
      name: copy.coverNotes.seriesHeading,
    })
    const section = heading.closest('section')
    expect(section).toHaveAttribute('aria-labelledby', heading.id)
    for (const paragraph of copy.coverNotes.series) {
      expect(within(section as HTMLElement).getByText(paragraph)).toBeInTheDocument()
    }
  })

  it('says the folk streams are paused and hand-writes no stream schedule', () => {
    const series = copy.coverNotes.series.join(' ')

    expect(series).toMatch(/\bpaused\b/)
    expect(series).not.toMatch(/\b(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/)
    expect(series).not.toMatch(/\bPM EST\b/)
    expect(series).not.toMatch(/running right now|on a break/)
  })

  it('renders the series section even when the feed is empty', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [] })

    render(await CoversPage())

    expect(
      screen.getByRole('heading', { level: 2, name: copy.coverNotes.seriesHeading }),
    ).toBeInTheDocument()
    expect(screen.getByText(copy.coverNotes.series[0])).toBeInTheDocument()
  })

  it('renders a card for each cover video from the adapter', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [VIDEO] })

    render(await CoversPage())

    expect(screen.getByRole('link', { name: /Cover of a folk song/ })).toHaveAttribute(
      'href',
      VIDEO.url,
    )
  })

  it('says there are no covers to show, with a channel link, when the fetch succeeded but is empty', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [] })

    render(await CoversPage())

    expect(screen.getByText('No covers to show.')).toBeInTheDocument()
    expect(screen.queryByText(/couldn.t load/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/coming soon|up yet|return|back soon/i)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: copy.covers.emptyCta })).toHaveAttribute(
      'href',
      YOUTUBE_CHANNEL_URL,
    )
  })

  it('says the covers could not load, with a channel link, when the fetch failed', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: false })

    render(await CoversPage())

    expect(screen.getByText(/Couldn.t load the covers right now\./)).toBeInTheDocument()
    expect(screen.queryByText(/no covers to show/i)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: copy.covers.emptyCta })).toHaveAttribute(
      'href',
      YOUTUBE_CHANNEL_URL,
    )
  })

  it('fetches cover videos from the adapter', async () => {
    getCoverVideosMock.mockResolvedValue({ ok: true, videos: [VIDEO] })

    await CoversPage()

    expect(getCoverVideosMock).toHaveBeenCalledOnce()
  })

  it('exposes page metadata from the gated copy source', () => {
    expect(metadata.title).toBe(copy.covers.pageTitle)
    expect(metadata.description).toBe(
      'Folk covers by CarsickYak, each linking to the full video on YouTube.',
    )
  })

  it('advertises its own url as canonical and og:url, not the home page', () => {
    expect(metadata.alternates?.canonical).toBe('https://carsickyak.crawfordyoung.dev/covers')
    expect(metadata.openGraph).toMatchObject({
      url: 'https://carsickyak.crawfordyoung.dev/covers',
      siteName: 'CarsickYak',
      images: ['/og.png'],
    })
  })
})
