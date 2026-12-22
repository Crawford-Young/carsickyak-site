'use client'

import { useEffect, useState } from 'react'

import { copy } from '@/lib/copy'
import { TWITCH_CHANNEL_URL } from '@/lib/links'
import type { LiveStatus } from '@/lib/twitch'

const POLL_INTERVAL_MS = 60_000

interface LiveBadgeProps {
  readonly initialStatus: LiveStatus
}

export function LiveBadge({ initialStatus }: LiveBadgeProps): React.JSX.Element {
  const [status, setStatus] = useState<LiveStatus>(initialStatus)

  useEffect(() => {
    const id = setInterval(() => {
      void fetch('/api/live')
        .then((res) => (res.ok ? (res.json() as Promise<LiveStatus>) : null))
        .then((next) => {
          if (next) setStatus(next)
        })
        .catch(() => undefined)
    }, POLL_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  if (!status.live) {
    return <span className="text-muted-foreground">{copy.live.offlineLabel}</span>
  }
  return (
    <a
      href={TWITCH_CHANNEL_URL}
      className="text-accent-text focus-visible:ring-ring inline-flex items-center gap-2 rounded font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:min-h-11"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span
        aria-hidden
        className="bg-ember size-2 animate-pulse rounded-full motion-reduce:animate-none"
      />
      {copy.live.liveLabel}
    </a>
  )
}
