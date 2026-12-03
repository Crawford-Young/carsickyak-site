import { render, screen, within } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

import { GameWriteups } from '@/components/yak2peak/game-writeups'
import { copy } from '@/lib/copy'
import { ranks } from '@/lib/ranks'
import type { RankEntry } from '@/lib/ranks'

const page = copy.yak2peakPage
const writeups: Readonly<Partial<Record<string, readonly string[]>>> = page.writeups

// Fixtures exercise every status-line branch:
// - done that exactly met its goal vs done that passed it
// - doing with a current rank vs doing with none yet (still leveling)
// - queued (goal only)
// 'Apex Legends' has no write-up in copy, so it covers the status-only path.
const FULL: readonly RankEntry[] = [
  { game: 'Rocket League', status: 'done', currentRank: 'Champion', peakGoal: 'Champion' },
  { game: 'Overwatch', status: 'done', currentRank: 'Diamond', peakGoal: 'Platinum' },
  { game: 'Apex Legends', status: 'doing', currentRank: 'Gold', peakGoal: 'Diamond' },
  { game: 'Marvel Rivals', status: 'doing', currentRank: null, peakGoal: 'Diamond' },
  { game: 'Valorant', status: 'queued', currentRank: null, peakGoal: 'Ascendant' },
  { game: 'CS2', status: 'queued', currentRank: null, peakGoal: '15,000 Premier' },
]

function gameArticle(game: string): HTMLElement {
  return screen.getByRole('article', { name: game })
}

describe('GameWriteups', () => {
  it('renders the gated section heading', () => {
    render(<GameWriteups ranks={FULL} />)

    expect(screen.getByRole('heading', { level: 2, name: page.gamesHeading })).toBeInTheDocument()
  })

  it('renders one titled write-up per game in ladder data order, then the next-steps block', () => {
    render(<GameWriteups ranks={FULL} />)

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles).toEqual([...FULL.map((entry) => entry.game), page.next.heading])
  })

  it('derives the status line from the data for a done game that passed its goal', () => {
    render(<GameWriteups ranks={FULL} />)

    const line = within(gameArticle('Overwatch')).getByText(
      page.status.doneExceeded('Platinum', 'Diamond'),
    )
    expect(line.textContent).toContain('Platinum')
    expect(line.textContent).toContain('Diamond')
  })

  it('derives the status line for a done game that exactly met its goal', () => {
    render(<GameWriteups ranks={FULL} />)

    expect(
      within(gameArticle('Rocket League')).getByText(page.status.doneMet('Champion')),
    ).toBeInTheDocument()
  })

  it('treats a done game with no recorded final rank as having met its goal', () => {
    const unrecorded: readonly RankEntry[] = [
      { game: 'Rocket League', status: 'done', currentRank: null, peakGoal: 'Champion' },
    ]

    render(<GameWriteups ranks={unrecorded} />)

    expect(
      within(gameArticle('Rocket League')).getByText(page.status.doneMet('Champion')),
    ).toBeInTheDocument()
  })

  it('derives the status line for a game in progress with a current rank', () => {
    render(<GameWriteups ranks={FULL} />)

    expect(
      within(gameArticle('Apex Legends')).getByText(page.status.doing('Gold', 'Diamond')),
    ).toBeInTheDocument()
  })

  it('derives the still-leveling status line for a game in progress with no rank yet', () => {
    render(<GameWriteups ranks={FULL} />)

    expect(
      within(gameArticle('Marvel Rivals')).getByText(page.status.doingUnranked('Diamond')),
    ).toBeInTheDocument()
  })

  it('derives the goal-only status line for a queued game', () => {
    render(<GameWriteups ranks={FULL} />)

    expect(
      within(gameArticle('CS2')).getByText(page.status.queued('15,000 Premier')),
    ).toBeInTheDocument()
  })

  it('renders the write-up paragraphs keyed by game name from the copy source', () => {
    render(<GameWriteups ranks={FULL} />)

    const article = gameArticle('Rocket League')
    const paragraphs = writeups['Rocket League'] ?? []
    expect(paragraphs.length).toBeGreaterThan(0)
    for (const paragraph of paragraphs) {
      expect(within(article).getByText(paragraph)).toBeInTheDocument()
    }
  })

  it('renders only the status line for a game with no write-up in copy', () => {
    render(<GameWriteups ranks={FULL} />)

    const article = gameArticle('Apex Legends')
    expect(within(article).getAllByText(/.+/, { selector: 'p' })).toHaveLength(1)
  })

  it('names the first queued game as next up, followed by the gated next-steps body', () => {
    render(<GameWriteups ranks={FULL} />)

    expect(screen.getByRole('heading', { level: 3, name: page.next.heading })).toBeInTheDocument()
    expect(screen.getByText(page.next.lead('Valorant'))).toBeInTheDocument()
    expect(screen.getByText(page.next.body)).toBeInTheDocument()
  })

  it('drops the next-up line but keeps the next-steps body when nothing is queued', () => {
    const noQueue = FULL.filter((entry) => entry.status !== 'queued')

    render(<GameWriteups ranks={noQueue} />)

    expect(screen.queryByText(page.next.lead('Valorant'))).not.toBeInTheDocument()
    expect(screen.getByText(page.next.body)).toBeInTheDocument()
  })

  it('has a write-up in copy for every game on the real ladder', () => {
    for (const entry of ranks) {
      expect(writeups[entry.game]?.length, entry.game).toBeGreaterThan(0)
    }
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<GameWriteups ranks={FULL} />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
