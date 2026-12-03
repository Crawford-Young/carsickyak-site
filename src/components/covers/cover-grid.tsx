import Image from 'next/image'

import { copy } from '@/lib/copy'
import { coverNoteFor } from '@/lib/cover-notes'
import { YOUTUBE_CHANNEL_URL } from '@/lib/links'
import type { VideoSummary } from '@/lib/youtube'

interface CoverGridProps {
  readonly videos: readonly VideoSummary[]
  /** The feed fetch failed, as opposed to succeeding with no covers. */
  readonly loadFailed?: boolean
}

const ABOVE_FOLD_THUMBNAIL_COUNT = 4

/**
 * This page's whole content IS the feed (unlike the home teaser strip), so
 * an empty feed renders a quiet empty state with a channel link instead of
 * disappearing — and a populated feed renders every video with no cap.
 */
export function CoverGrid({ videos, loadFailed = false }: CoverGridProps): React.JSX.Element {
  if (videos.length === 0) {
    return (
      <p className="text-muted-foreground mt-16 text-center text-base">
        {loadFailed ? copy.covers.loadFailed : copy.covers.empty}{' '}
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground focus-visible:ring-ring rounded underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {copy.covers.emptyCta}
        </a>
      </p>
    )
  }

  return (
    <ul className="mt-12 grid gap-8 sm:grid-cols-2">
      {videos.map((video, index) => {
        const note = coverNoteFor(video.title)
        return (
          <li key={video.videoId}>
            <article className="border-border/60 group rounded-lg border transition-colors">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-visible:ring-ring block rounded-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <div className="bg-muted relative aspect-video overflow-hidden rounded-t-lg">
                  {video.thumbnailUrl ? (
                    <Image
                      src={video.thumbnailUrl}
                      alt=""
                      fill
                      unoptimized
                      priority={index < ABOVE_FOLD_THUMBNAIL_COUNT}
                      sizes="(min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  ) : null}
                </div>
                {/* Padding on the clamped element would show a slice of the third line. */}
                <div className="p-4">
                  <p className="line-clamp-2 text-base font-medium">{video.title}</p>
                </div>
              </a>
              {note && <p className="text-muted-foreground -mt-2 px-4 pb-4 text-sm">{note}</p>}
            </article>
          </li>
        )
      })}
    </ul>
  )
}
