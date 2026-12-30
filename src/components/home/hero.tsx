import Image from 'next/image'

import { copy } from '@/lib/copy'
import { hashedPhoto } from '@/lib/photos'

const HERO_PHOTO = '/photos/cy-photo-ridgeline-sunrise.jpeg'
const HERO_LOCKUP = '/brand/cy-lockup-horizontal-light.svg'
const LOCKUP_WIDTH_PX = 320
const LOCKUP_HEIGHT_PX = 72

export function Hero(): React.JSX.Element {
  return (
    <section className="flex flex-col">
      <div className="px-page relative flex min-h-[44vh] flex-col items-center justify-center gap-6 overflow-hidden py-14 text-center">
        <Image
          src={hashedPhoto(HERO_PHOTO)}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Forced colors would turn this scrim light and wash out the light wordmark. */}
        <div aria-hidden className="absolute inset-0 bg-black/60 forced-color-adjust-none" />
        <div className="relative flex flex-col items-center gap-5">
          <Image
            src={HERO_LOCKUP}
            alt={copy.nav.brand}
            width={LOCKUP_WIDTH_PX}
            height={LOCKUP_HEIGHT_PX}
            priority
            className="w-56 max-w-[70vw] sm:w-72"
          />
          <h1 className="max-w-2xl font-serif text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
            {copy.hero.headline}
          </h1>
        </div>
      </div>
      <p className="text-muted-foreground px-page mx-auto max-w-2xl py-6 text-center text-lg">
        {copy.hero.subline}
      </p>
    </section>
  )
}
