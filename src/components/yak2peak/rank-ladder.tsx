import type { LucideIcon } from 'lucide-react'
import { ArrowUp, Check, Circle } from 'lucide-react'

import { copy } from '@/lib/copy'
import type { RankEntry } from '@/lib/ranks'

const ARROW = '→'
const NO_RANK_PLACEHOLDER = '—'

interface RankLadderProps {
  readonly ranks: readonly RankEntry[]
}

interface GroupConfig {
  readonly status: RankEntry['status']
  readonly heading: string
  readonly icon: LucideIcon
  readonly iconClass: string
}

// Rendered top to bottom: active climb spotlight first, followed by completed
// peaks and queued ladders.
const GROUPS: readonly GroupConfig[] = [
  {
    status: 'doing',
    heading: copy.yak2peakLadder.doingHeading,
    icon: ArrowUp,
    iconClass: 'text-accent-text',
  },
  {
    status: 'done',
    heading: copy.yak2peakLadder.doneHeading,
    icon: Check,
    iconClass: 'text-accent-text',
  },
  {
    status: 'queued',
    heading: copy.yak2peakLadder.queuedHeading,
    icon: Circle,
    iconClass: 'text-muted-foreground',
  },
]

function rankDisplay(entry: RankEntry): string {
  if (entry.status === 'done') {
    return entry.currentRank === null || entry.currentRank === entry.peakGoal
      ? entry.peakGoal
      : `${entry.currentRank} (${copy.yak2peakLadder.goalPrefix} ${entry.peakGoal})`
  }
  if (entry.status === 'doing') {
    return `${entry.currentRank ?? NO_RANK_PLACEHOLDER} ${ARROW} ${entry.peakGoal}`
  }
  return `${copy.yak2peakLadder.goalPrefix} ${entry.peakGoal}`
}

export function RankLadder({ ranks }: RankLadderProps): React.JSX.Element {
  if (ranks.length === 0) {
    return <p className="text-muted-foreground mt-10 text-base">{copy.yak2peakLadder.empty}</p>
  }

  return (
    <div className="mt-10 flex flex-col gap-12">
      {GROUPS.map((group) => {
        const entries = ranks.filter((entry) => entry.status === group.status)
        if (entries.length === 0) {
          return null
        }
        const headingId = `ladder-${group.status}`
        const Icon = group.icon
        const isDoing = group.status === 'doing'
        return (
          <section
            key={group.status}
            aria-labelledby={headingId}
            className={
              isDoing ? 'bg-accent-subtle border-accent/30 rounded-lg border p-6' : undefined
            }
          >
            <h2
              id={headingId}
              className={
                isDoing
                  ? 'text-accent-text text-xs font-medium tracking-[0.2em] uppercase'
                  : 'text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase'
              }
            >
              {group.heading}
            </h2>
            <ul className="mt-4 flex flex-col gap-4">
              {entries.map((entry) => (
                <li key={entry.game} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <Icon aria-hidden="true" className={`size-4 flex-none ${group.iconClass}`} />
                  <span className="text-foreground font-serif text-xl font-semibold tracking-tight">
                    {entry.game}
                  </span>
                  <span
                    className={
                      isDoing
                        ? 'text-accent-subtle-foreground ml-auto text-right text-sm font-medium'
                        : 'text-muted-foreground ml-auto text-right text-sm'
                    }
                  >
                    {rankDisplay(entry)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
