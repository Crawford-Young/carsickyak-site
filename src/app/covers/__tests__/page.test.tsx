import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { copy } from '@/lib/copy'
import { YOUTUBE_CHANNEL_URL } from '@/lib/links'
import type { VideoSummary } from '@/lib/youtube'

// Mock the adapter at the module boundary: page.tsx value-imports it, and its
// real module transitively reaches src/env.ts, which throws under happy-dom
// (the isServer trap). Mocking here keeps the render env-free.
const { getCoverVideosMock } = vi.hoisted(() => ({
  getCoverVideosMock: vi.fn<() => Promise<VideoSummary[]>>(),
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
    getCoverVideosMock.mockResolvedValue([VIDEO])

    render(await CoversPage())

    expect(
      screen.getByRole('heading', { level: 1, name: copy.covers.pageTitle }),
    ).toBeInTheDocument()
    expect(screen.getByText(copy.covers.intro)).toBeInTheDocument()
  })

  it.each([
    ['populated', [VIDEO]],
    ['empty', []],
  ])('always renders the standing paragraph above the grid (%s feed)', async (_, videos) => {
    getCoverVideosMock.mockResolvedValue(videos)

    render(await CoversPage())

    expect(
      screen.getByText(
        'Folk covers. Each one opens the full video on YouTube, where the rest of the channel lives too.',
      ),
    ).toBeInTheDocument()
  })

  it('renders the series section with its heading and every paragraph', async () => {
    getCoverVideosMock.mockResolvedValue([VIDEO])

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
    getCoverVideosMock.mockResolvedValue([])

    render(await CoversPage())

    expect(
      screen.getByRole('heading', { level: 2, name: copy.coverNotes.seriesHeading }),
    ).toBeInTheDocument()
    expect(screen.getByText(copy.coverNotes.series[0])).toBeInTheDocument()
  })

  it('renders a card for each cover video from the adapter', async () => {
    getCoverVideosMock.mockResolvedValue([VIDEO])

    render(await CoversPage())

    expect(screen.getByRole('link', { name: /Cover of a folk song/ })).toHaveAttribute(
      'href',
      VIDEO.url,
    )
  })

  it('renders the quiet empty state with a channel link when the feed is empty', async () => {
    getCoverVideosMock.mockResolvedValue([])

    render(await CoversPage())

    // The page must never read as under construction: the empty state names
    // what happened, not a promise of future content.
    expect(screen.getByText('No covers to show right now.')).toBeInTheDocument()
    expect(screen.queryByText(/coming soon|up yet/i)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: copy.covers.emptyCta })).toHaveAttribute(
      'href',
      YOUTUBE_CHANNEL_URL,
    )
  })

  it('fetches cover videos from the adapter', async () => {
    getCoverVideosMock.mockResolvedValue([VIDEO])

    await CoversPage()

    expect(getCoverVideosMock).toHaveBeenCalledOnce()
  })

  it('exposes page metadata from the gated copy source', () => {
    expect(metadata.title).toBe(copy.covers.pageTitle)
    expect(metadata.description).toBe(copy.meta.covers)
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
