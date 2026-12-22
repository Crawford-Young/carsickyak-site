import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { Yak2PeakTeaser } from '@/components/home/yak2peak-teaser'
import { copy } from '@/lib/copy'
import type * as ScheduleModule from '@/lib/stream-schedule'
import type { RankEntry } from '@/lib/ranks'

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

const RANKS: readonly RankEntry[] = [
  { game: 'Rocket League', status: 'done', currentRank: 'Grand Champion', peakGoal: 'Champion' },
  { game: 'Overwatch', status: 'done', currentRank: 'Diamond', peakGoal: 'Platinum' },
  { game: 'Valorant', status: 'queued', currentRank: null, peakGoal: 'Ascendant' },
  { game: 'CS2', status: 'queued', currentRank: null, peakGoal: '15,000 Premier' },
]

describe('Yak2PeakTeaser', () => {
  beforeEach(() => {
    schedule.paused = true
  })

  it('says yak2peak is on pause before the cards', () => {
    render(<Yak2PeakTeaser ranks={RANKS} />)

    const notice = screen.getByText('yak2peak and the folk streams are on pause.')
    expect(
      notice.compareDocumentPosition(screen.getByText('Overwatch')) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('says nothing about a pause when the schedule is running', () => {
    schedule.paused = false

    render(<Yak2PeakTeaser ranks={RANKS} />)

    expect(
      screen.queryByText('yak2peak and the folk streams are on pause.'),
    ).not.toBeInTheDocument()
  })

  it('renders the gated section heading', () => {
    render(<Yak2PeakTeaser ranks={RANKS} />)

    expect(screen.getByRole('heading', { name: copy.sections.yak2peakTeaser })).toBeInTheDocument()
  })

  it('features the latest completed game (last done entry) with its rank under the gated label', () => {
    render(<Yak2PeakTeaser ranks={RANKS} />)

    expect(screen.getByText(copy.yak2peakTeaser.latestDone)).toBeInTheDocument()
    expect(screen.getByText('Overwatch')).toBeInTheDocument()
    expect(screen.getByText(/Diamond/)).toBeInTheDocument()
  })

  it('features the next queued game (first queued entry) under the gated label with its goal', () => {
    render(<Yak2PeakTeaser ranks={RANKS} />)

    expect(screen.getByText('queued')).toBeInTheDocument()
    expect(screen.queryByText('next up')).not.toBeInTheDocument()
    expect(screen.getByText('Valorant')).toBeInTheDocument()
    expect(screen.getByText(`${copy.yak2peakTeaser.goalPrefix} Ascendant`)).toBeInTheDocument()
  })

  it('wraps both teaser cards in links to the full yak2peak page', () => {
    render(<Yak2PeakTeaser ranks={RANKS} />)

    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    links.forEach((link) => {
      expect(link).toHaveAttribute('href', '/yak2peak')
    })
  })

  it('does not render the removed motto text', () => {
    render(<Yak2PeakTeaser ranks={RANKS} />)

    expect(screen.queryByText('Consistency > everything.')).not.toBeInTheDocument()
  })

  it('omits the completed feature when nothing is done yet', () => {
    const queuedOnly: readonly RankEntry[] = [
      { game: 'Valorant', status: 'queued', currentRank: null, peakGoal: 'Ascendant' },
    ]

    render(<Yak2PeakTeaser ranks={queuedOnly} />)

    expect(screen.queryByText('Overwatch')).not.toBeInTheDocument()
    expect(screen.getByText('Valorant')).toBeInTheDocument()
  })

  it('omits the next-up feature when nothing is queued', () => {
    const doneOnly: readonly RankEntry[] = [
      {
        game: 'Rocket League',
        status: 'done',
        currentRank: 'Grand Champion',
        peakGoal: 'Champion',
      },
    ]

    render(<Yak2PeakTeaser ranks={doneOnly} />)

    expect(screen.getByText('Rocket League')).toBeInTheDocument()
    expect(screen.queryByText('Valorant')).not.toBeInTheDocument()
  })

  it('renders a doing spotlight card first when an active climb exists', () => {
    const withDoing: readonly RankEntry[] = [
      ...RANKS,
      { game: 'Apex Legends', status: 'doing', currentRank: 'Gold', peakGoal: 'Diamond' },
    ]

    render(<Yak2PeakTeaser ranks={withDoing} />)

    expect(screen.getByText(copy.yak2peakTeaser.doing)).toBeInTheDocument()
    expect(screen.getByText('Apex Legends')).toBeInTheDocument()
    expect(screen.getByText('Gold → Diamond')).toBeInTheDocument()
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveTextContent('Apex Legends')
  })

  it('uses the placeholder when a doing climb has no current rank yet', () => {
    const doingUnranked: readonly RankEntry[] = [
      { game: 'Marvel Rivals', status: 'doing', currentRank: null, peakGoal: 'Diamond' },
    ]

    render(<Yak2PeakTeaser ranks={doingUnranked} />)

    expect(screen.getByText('— → Diamond')).toBeInTheDocument()
  })

  it('renders nothing when there are no doing, done, or queued entries', () => {
    const { container } = render(<Yak2PeakTeaser ranks={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Yak2PeakTeaser ranks={RANKS} />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
