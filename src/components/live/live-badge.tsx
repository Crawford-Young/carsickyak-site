import { copy } from '@/lib/copy'
import { TWITCH_CHANNEL_URL } from '@/lib/links'
import type { LiveStatus } from '@/lib/twitch'

interface LiveBadgeProps {
  readonly status: LiveStatus
}

export function LiveBadge({ status }: LiveBadgeProps): React.JSX.Element {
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
