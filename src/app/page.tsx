import type { Metadata } from 'next'

import { ContentStrip } from '@/components/home/content-strip'
import { Hero } from '@/components/home/hero'
import { HomeIntro } from '@/components/home/home-intro'
import { LiveBand } from '@/components/home/live-band'
import { Yak2PeakTeaser } from '@/components/home/yak2peak-teaser'
import { copy } from '@/lib/copy'
import { pageMetadata } from '@/lib/page-metadata'
import { ranks } from '@/lib/ranks'
import { buildProfileJsonLd, serializeJsonLd } from '@/lib/structured-data'
import { getLiveStatus } from '@/lib/twitch'
import { getLatestVideos } from '@/lib/youtube'

export const metadata: Metadata = pageMetadata({ route: '/', description: copy.meta.home })

// Prerendered, then regenerated at most once a minute. force-static is what lets
// the Twitch token POST stay `no-store` (never written to the data cache)
// without making the whole route dynamic. The explicit window matters when the
// token request fails: no revalidating fetch then runs to set one.
export const dynamic = 'force-static'
export const revalidate = 60

export default async function HomePage(): Promise<React.JSX.Element> {
  const [status, videos] = await Promise.all([getLiveStatus(), getLatestVideos()])
  return (
    <main id="main-content" className="flex flex-col pb-12">
      <link rel="preconnect" href="https://i.ytimg.com" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildProfileJsonLd()) }}
      />
      <Hero />
      <HomeIntro />
      <LiveBand status={status} latestVideo={videos[0]} />
      <ContentStrip videos={videos} />
      <Yak2PeakTeaser ranks={ranks} />
    </main>
  )
}
