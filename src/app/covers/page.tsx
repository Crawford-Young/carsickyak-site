import type { Metadata } from 'next'

import { CoverGrid } from '@/components/covers/cover-grid'
import { copy } from '@/lib/copy'
import { pageMetadata } from '@/lib/page-metadata'
import { getCoverVideos } from '@/lib/youtube'

export const metadata: Metadata = pageMetadata({
  route: '/covers',
  title: copy.covers.pageTitle,
  description: copy.meta.covers,
})

const SERIES_HEADING_ID = 'covers-series-heading'

export default async function CoversPage(): Promise<React.JSX.Element> {
  const result = await getCoverVideos()
  return (
    <main id="main-content" className="mx-auto w-full max-w-5xl px-6 py-16">
      <link rel="preconnect" href="https://i.ytimg.com" />
      <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        {copy.covers.pageTitle}
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-lg">{copy.covers.intro}</p>
      <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed">
        {copy.covers.standing}
      </p>
      <CoverGrid videos={result.ok ? result.videos : []} loadFailed={!result.ok} />
      <section aria-labelledby={SERIES_HEADING_ID} className="mt-20 max-w-2xl">
        <h2 id={SERIES_HEADING_ID} className="font-serif text-2xl font-semibold tracking-tight">
          {copy.coverNotes.seriesHeading}
        </h2>
        {copy.coverNotes.series.map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground mt-4 text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>
    </main>
  )
}
