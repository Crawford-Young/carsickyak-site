import Link from 'next/link'

import { copy } from '@/lib/copy'
import { TWITCH_CHANNEL_URL } from '@/lib/links'

const YAK2PEAK_HREF = '/yak2peak'
const COVERS_HREF = '/covers'
const ABOUT_HREF = '/about'
const LINK_CLASS = 'text-foreground underline underline-offset-4'

const intro = copy.homeIntro

export function HomeIntro(): React.JSX.Element {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <h2 className="font-serif text-2xl font-semibold tracking-tight">{intro.heading}</h2>
      <div className="text-muted-foreground mt-6 flex max-w-3xl flex-col gap-4 text-base leading-relaxed">
        <p>{intro.origin}</p>
        <p>
          <a
            href={TWITCH_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {intro.twitchLabel}
          </a>{' '}
          {intro.stream}
        </p>
        <p>{intro.schedule}</p>
        <p>
          {intro.sitePointer}{' '}
          <Link href={YAK2PEAK_HREF} className={LINK_CLASS}>
            {intro.yak2peakLabel}
          </Link>{' '}
          {intro.yak2peak}
        </p>
        <p>
          <Link href={COVERS_HREF} className={LINK_CLASS}>
            {intro.coversLabel}
          </Link>{' '}
          {intro.covers}{' '}
          <Link href={ABOUT_HREF} className={LINK_CLASS}>
            {intro.aboutLabel}
          </Link>{' '}
          {intro.about}
        </p>
        <p>{intro.elsewhere}</p>
      </div>
    </section>
  )
}
