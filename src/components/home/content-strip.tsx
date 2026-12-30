import Image from 'next/image'

import { copy } from '@/lib/copy'
import type { VideoSummary } from '@/lib/youtube'

const MAX_CARDS = 6

interface ContentStripProps {
  readonly videos: readonly VideoSummary[]
}

export function ContentStrip({ videos }: ContentStripProps): React.JSX.Element | null {
  if (videos.length === 0) {
    return null
  }
  const cards = videos.slice(0, MAX_CARDS)
  return (
    <section className="px-page mx-auto w-full max-w-5xl py-12">
      <h2 className="font-serif text-2xl font-semibold tracking-tight">
        {copy.sections.latestVideos}
      </h2>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((video) => (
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
                      sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  ) : null}
                </div>
                {/* Padding on the clamped element would show a slice of the third line. */}
                <div className="p-4">
                  <p className="line-clamp-2 text-sm font-medium">{video.title}</p>
                </div>
              </a>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
