import type { Metadata } from 'next'
import Image from 'next/image'

import { copy } from '@/lib/copy'
import { pageMetadata } from '@/lib/page-metadata'
import { hashedPhoto } from '@/lib/photos'

export const metadata: Metadata = pageMetadata({
  route: '/about',
  title: copy.about.pageTitle,
  description: copy.meta.about,
})

export default function AboutPage(): React.JSX.Element {
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-6 py-16">
      <section className="flex flex-col items-center text-center">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          {copy.about.bio.name}
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-base">{copy.about.bio.tagline}</p>
        <p className="mt-6 text-lg">{copy.about.bio.line}</p>
        <p className="mt-8 font-serif text-2xl font-semibold tracking-tight text-balance">
          {copy.about.philosophy}
        </p>
      </section>

      <section className="mt-20 grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            {copy.about.ranked.heading}
          </h2>
          <p className="text-muted-foreground mt-3 text-base leading-relaxed">
            {copy.about.ranked.body}
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            {copy.about.folk.heading}
          </h2>
          <p className="text-muted-foreground mt-3 text-base leading-relaxed">
            {copy.about.folk.body}
          </p>
        </div>
      </section>

      <div className="mt-20 flex flex-col gap-12">
        {copy.about.essay.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl font-semibold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <figure className="mt-20 flex flex-col items-center text-center">
        <blockquote className="max-w-2xl font-serif text-2xl leading-snug font-medium text-balance sm:text-3xl">
          {copy.about.quote.text}
        </blockquote>
        <figcaption className="text-muted-foreground mt-5 text-sm tracking-[0.2em] uppercase">
          <cite className="not-italic">{copy.about.quote.attribution}</cite>
        </figcaption>
      </figure>

      <section className="mt-20 grid gap-4 sm:grid-cols-3">
        {copy.about.photos.map((photo) => (
          <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src={hashedPhoto(photo.src)}
              alt={photo.alt}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>
    </main>
  )
}
