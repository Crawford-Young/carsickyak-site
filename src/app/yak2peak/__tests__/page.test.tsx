import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Yak2PeakPage, { metadata } from '@/app/yak2peak/page'
import { copy } from '@/lib/copy'
import type * as ScheduleModule from '@/lib/stream-schedule'

// The real module with a switchable `paused`, so both states are exercised.
const schedule = vi.hoisted(() => ({ paused: true }))

vi.mock('@/lib/stream-schedule', async (importOriginal) => {
  const original = await importOriginal<typeof ScheduleModule>()
  return {
    ...original,
    STREAM_SCHEDULE: {
      ...original.STREAM_SCHEDULE,
      get paused() {
        return schedule.paused
      },
    },
  }
})

describe('Yak2PeakPage', () => {
  beforeEach(() => {
    schedule.paused = true
  })

  it('says yak2peak is on pause before the ladder', () => {
    render(<Yak2PeakPage />)

    const notice = screen.getByText('yak2peak and the folk streams are on pause.')
    expect(
      notice.compareDocumentPosition(screen.getByText('Rocket League', { selector: 'span' })) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('says nothing about a pause when the schedule is running', () => {
    schedule.paused = false

    render(<Yak2PeakPage />)

    expect(
      screen.queryByText('yak2peak and the folk streams are on pause.'),
    ).not.toBeInTheDocument()
  })

  it('renders the page title as the top-level heading', () => {
    render(<Yak2PeakPage />)

    expect(
      screen.getByRole('heading', { level: 1, name: copy.yak2peakLadder.pageTitle }),
    ).toBeInTheDocument()
  })

  it('renders the gated intro line', () => {
    render(<Yak2PeakPage />)

    expect(screen.getByText(copy.yak2peak.intro)).toBeInTheDocument()
  })

  it('explains how the challenge works from the copy source', () => {
    render(<Yak2PeakPage />)

    expect(
      screen.getByRole('heading', { level: 2, name: copy.yak2peakPage.howItWorks.heading }),
    ).toBeInTheDocument()
    for (const paragraph of copy.yak2peakPage.howItWorks.paragraphs) {
      expect(screen.getByText(paragraph)).toBeInTheDocument()
    }
  })

  it('words the series as paused — no prose or status line claims a climb is live now', () => {
    const { howItWorks, status, next } = copy.yak2peakPage
    const prose = [
      ...howItWorks.paragraphs,
      status.doing('Gold', 'Diamond'),
      status.doingUnranked('Diamond'),
      next.lead('Valorant'),
      next.body,
    ].join(' ')

    expect(prose).not.toMatch(/\bnow\b|\bhappen\b|\bup next\b|running right now/i)
    expect(next.body).toMatch(/\bpaused\b/)
    expect(next.lead('Valorant')).toBe('Valorant was next in line.')
  })

  it('renders the ladder of real games from the ranks data', () => {
    render(<Yak2PeakPage />)

    expect(
      screen.getByRole('heading', { level: 2, name: copy.yak2peakLadder.doneHeading }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Rocket League').length).toBeGreaterThan(0)
  })

  it('renders a write-up for each real game under the ladder', () => {
    render(<Yak2PeakPage />)

    expect(
      screen.getByRole('heading', { level: 2, name: copy.yak2peakPage.gamesHeading }),
    ).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Rocket League' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Valorant' })).toBeInTheDocument()
  })

  it('exposes page metadata from the gated copy source', () => {
    expect(metadata.title).toBe(copy.yak2peakLadder.pageTitle)
    expect(metadata.description).toBe(copy.meta.yak2peak)
  })

  it('advertises its own url as canonical and og:url, not the home page', () => {
    expect(metadata.alternates?.canonical).toBe('https://carsickyak.crawfordyoung.dev/yak2peak')
    expect(metadata.openGraph).toMatchObject({
      url: 'https://carsickyak.crawfordyoung.dev/yak2peak',
      siteName: 'CarsickYak',
      images: ['/og.png'],
    })
  })
})
