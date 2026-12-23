import { copy } from '@/lib/copy'
import type { RankEntry } from '@/lib/ranks'

const page = copy.yak2peakPage

// Keyed by the game name in ranks.json; a game without an entry renders its
// derived status line alone.
const WRITEUPS: Readonly<Partial<Record<string, readonly string[]>>> = page.writeups

const HEADING_ID = 'ladder-games'
const NEXT_HEADING_ID = 'ladder-next'
const PARAGRAPH_CLASS = 'text-muted-foreground mt-3 text-base leading-relaxed'

interface GameWriteupsProps {
  readonly ranks: readonly RankEntry[]
}

function statusLine(entry: RankEntry): string {
  if (entry.status === 'done') {
    return entry.currentRank === null || entry.currentRank === entry.peakGoal
      ? page.status.doneMet(entry.peakGoal)
      : page.status.doneExceeded(entry.peakGoal, entry.currentRank)
  }
  if (entry.status === 'doing') {
    return entry.currentRank === null
      ? page.status.doingUnranked(entry.peakGoal)
      : page.status.doing(entry.currentRank, entry.peakGoal)
  }
  return page.status.queued(entry.peakGoal)
}

function gameId(game: string): string {
  return `game-${game.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

export function GameWriteups({ ranks }: GameWriteupsProps): React.JSX.Element {
  const nextQueued = ranks.find((entry) => entry.status === 'queued')
  return (
    <section aria-labelledby={HEADING_ID} className="mt-16">
      <h2 id={HEADING_ID} className="font-serif text-2xl font-semibold tracking-tight">
        {page.gamesHeading}
      </h2>
      <div className="mt-8 flex flex-col gap-10">
        {ranks.map((entry) => {
          const id = gameId(entry.game)
          return (
            <article key={entry.game} aria-labelledby={id}>
              <h3 id={id} className="font-serif text-xl font-semibold tracking-tight">
                {entry.game}
              </h3>
              <p className="text-foreground mt-2 text-base font-medium">{statusLine(entry)}</p>
              {(WRITEUPS[entry.game] ?? []).map((paragraph) => (
                <p key={paragraph} className={PARAGRAPH_CLASS}>
                  {paragraph}
                </p>
              ))}
            </article>
          )
        })}
        <article aria-labelledby={NEXT_HEADING_ID}>
          <h3 id={NEXT_HEADING_ID} className="font-serif text-xl font-semibold tracking-tight">
            {page.next.heading}
          </h3>
          {nextQueued ? (
            <p className="text-foreground mt-2 text-base font-medium">
              {page.next.lead(nextQueued.game)}
            </p>
          ) : null}
          <p className={PARAGRAPH_CLASS}>{page.next.body}</p>
        </article>
      </div>
    </section>
  )
}
