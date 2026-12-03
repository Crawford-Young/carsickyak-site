import type { Metadata } from 'next'

import { GameWriteups } from '@/components/yak2peak/game-writeups'
import { RankLadder } from '@/components/yak2peak/rank-ladder'
import { copy } from '@/lib/copy'
import { pageMetadata } from '@/lib/page-metadata'
import { ranks } from '@/lib/ranks'
import { STREAM_SCHEDULE } from '@/lib/stream-schedule'

export const metadata: Metadata = pageMetadata({
  route: '/yak2peak',
  title: copy.yak2peakLadder.pageTitle,
  description: copy.meta.yak2peak,
})

const HOW_IT_WORKS_ID = 'how-it-works'

export default function Yak2PeakPage(): React.JSX.Element {
  const { howItWorks } = copy.yak2peakPage
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">
        {copy.yak2peakLadder.pageTitle}
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-lg">{copy.yak2peak.intro}</p>
      {STREAM_SCHEDULE.paused ? (
        <p className="text-muted-foreground mt-4 text-base">{copy.contact.schedulePaused}</p>
      ) : null}
      <section aria-labelledby={HOW_IT_WORKS_ID} className="mt-12">
        <h2 id={HOW_IT_WORKS_ID} className="font-serif text-2xl font-semibold tracking-tight">
          {howItWorks.heading}
        </h2>
        {howItWorks.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground mt-3 text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>
      <RankLadder ranks={ranks} />
      <GameWriteups ranks={ranks} />
    </main>
  )
}
