'use client'

import { useEffect, useState } from 'react'

import { LiveBadge } from '@/components/live/live-badge'
import { copy } from '@/lib/copy'
import { TWITCH_CHANNEL_URL } from '@/lib/links'
import type { LiveStatus } from '@/lib/twitch'
import type { VideoSummary } from '@/lib/youtube'

const POLL_INTERVAL_MS = 60_000

interface LiveBandProps {
  readonly status: LiveStatus
  readonly latestVideo: VideoSummary | undefined
}

export function LiveBand({ status: initialStatus, latestVideo }: LiveBandProps): React.JSX.Element {
  const [status, setStatus] = useState<LiveStatus>(initialStatus)

  useEffect(() => {
    const poll = (): void => {
      void fetch('/api/live')
        .then((res) => (res.ok ? (res.json() as Promise<LiveStatus>) : null))
        .then((next) => {
          if (next) setStatus(next)
        })
        .catch(() => undefined)
    }
    // The page is prerendered, so `initialStatus` can be out of date already.
    poll()
    const id = setInterval(poll, POLL_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="px-page mx-auto flex w-full max-w-5xl justify-center py-6">
      <div className="bg-surface border-border/60 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border px-5 py-2.5 text-center text-sm">
        <LiveBadge status={status} />
        {status.live ? (
          <>
            {status.title ? (
              <p className="text-muted-foreground max-w-md text-balance">{status.title}</p>
            ) : null}
            <a
              href={TWITCH_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground hover:bg-accent-hover hover:text-accent-hover-foreground focus-visible:ring-ring rounded-full px-4 py-1.5 text-sm font-semibold transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              {copy.live.watchCta}
            </a>
          </>
        ) : latestVideo ? (
          <a
            href={latestVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-text hover:text-foreground focus-visible:ring-ring rounded font-medium underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
          >
            {copy.live.latestDropLabel}
          </a>
        ) : null}
      </div>
    </section>
  )
}
