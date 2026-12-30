import type { Metadata } from 'next'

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

export default function Yak2PeakPage(): React.JSX.Element {
  return (
    <main id="main-content" className="px-page mx-auto w-full max-w-3xl py-16">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">
        {copy.yak2peakLadder.pageTitle}
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-lg">{copy.yak2peak.intro}</p>
      {STREAM_SCHEDULE.paused ? (
        <p className="text-muted-foreground mt-4 text-base">{copy.contact.schedulePaused}</p>
      ) : null}
      <RankLadder ranks={ranks} />
    </main>
  )
}
