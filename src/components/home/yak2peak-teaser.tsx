import { ArrowUp } from 'lucide-react'
import Link from 'next/link'

import { copy } from '@/lib/copy'
import type { RankEntry } from '@/lib/ranks'
import { STREAM_SCHEDULE } from '@/lib/stream-schedule'

const YAK2PEAK_HREF = '/yak2peak'
const ARROW = '→'
const NO_RANK_PLACEHOLDER = '—'

interface Yak2PeakTeaserProps {
  readonly ranks: readonly RankEntry[]
}

function activeDoingEntry(ranks: readonly RankEntry[]): RankEntry | undefined {
  return ranks.find((entry) => entry.status === 'doing')
}

function latestDoneEntry(ranks: readonly RankEntry[]): RankEntry | undefined {
  return ranks.findLast((entry) => entry.status === 'done')
}

function nextQueuedEntry(ranks: readonly RankEntry[]): RankEntry | undefined {
  return ranks.find((entry) => entry.status === 'queued')
}

export function Yak2PeakTeaser({ ranks }: Yak2PeakTeaserProps): React.JSX.Element | null {
  const doing = activeDoingEntry(ranks)
  const latestDone = latestDoneEntry(ranks)
  const nextQueued = nextQueuedEntry(ranks)

  if (!doing && !latestDone && !nextQueued) {
    return null
  }

  return (
    <section className="px-page mx-auto w-full max-w-5xl py-12">
      <h2 className="font-serif text-2xl font-semibold tracking-tight">
        {copy.sections.yak2peakTeaser}
      </h2>
      {STREAM_SCHEDULE.paused ? (
        <p className="text-muted-foreground mt-2 text-base">{copy.contact.schedulePaused}</p>
      ) : null}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {doing ? (
          <Link
            href={YAK2PEAK_HREF}
            className="bg-accent-subtle border-accent/30 hover:border-accent focus-visible:ring-ring p-page rounded-lg border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:col-span-2"
          >
            <p className="text-accent-text flex items-center gap-1.5 text-xs font-medium tracking-[0.2em] uppercase">
              <ArrowUp aria-hidden="true" className="size-4 flex-none" />
              {copy.yak2peakTeaser.doing}
            </p>
            <p className="text-foreground mt-2 font-serif text-xl font-semibold">{doing.game}</p>
            <p className="text-accent-subtle-foreground mt-1 font-medium">
              {doing.currentRank ?? NO_RANK_PLACEHOLDER} {ARROW} {doing.peakGoal}
            </p>
          </Link>
        ) : null}
        {latestDone ? (
          <Link
            href={YAK2PEAK_HREF}
            className="border-border/60 hover:border-border focus-visible:ring-ring p-page rounded-lg border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
              {copy.yak2peakTeaser.latestDone}
            </p>
            <p className="mt-2 font-serif text-xl font-semibold">{latestDone.game}</p>
            <p className="text-accent-text mt-1 font-medium">{latestDone.currentRank}</p>
          </Link>
        ) : null}
        {nextQueued ? (
          <Link
            href={YAK2PEAK_HREF}
            className="border-border/60 hover:border-border focus-visible:ring-ring p-page rounded-lg border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
              {copy.yak2peakTeaser.queued}
            </p>
            <p className="mt-2 font-serif text-xl font-semibold">{nextQueued.game}</p>
            <p className="text-muted-foreground mt-1">
              {copy.yak2peakTeaser.goalPrefix} {nextQueued.peakGoal}
            </p>
          </Link>
        ) : null}
      </div>
    </section>
  )
}
