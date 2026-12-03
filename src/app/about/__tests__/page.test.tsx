import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

import { copy } from '@/lib/copy'

import AboutPage, { metadata } from '@/app/about/page'

const MIN_MEANINGFUL_ALT_LENGTH = 10

describe('AboutPage', () => {
  it('renders the bio block with the canonical tagline and bio line', () => {
    render(<AboutPage />)

    expect(screen.getByRole('heading', { level: 1, name: copy.about.bio.name })).toBeInTheDocument()
    expect(screen.getByText(copy.about.bio.tagline)).toBeInTheDocument()
    expect(screen.getByText(copy.about.bio.line)).toBeInTheDocument()
  })

  it('renders the philosophy line', () => {
    render(<AboutPage />)

    expect(screen.getByText(copy.about.philosophy)).toBeInTheDocument()
  })

  it('renders the Camus pull-quote as a serif blockquote with attribution', () => {
    render(<AboutPage />)

    const quote = screen.getByText(copy.about.quote.text)
    const blockquote = quote.closest('blockquote')
    expect(blockquote).not.toBeNull()
    expect(blockquote).toHaveClass('font-serif')
    expect(screen.getByText(copy.about.quote.attribution)).toBeInTheDocument()
  })

  it('renders both halves of the split — ranked arc and folk outdoorsman', () => {
    render(<AboutPage />)

    expect(screen.getByRole('heading', { name: copy.about.ranked.heading })).toBeInTheDocument()
    expect(screen.getByText(copy.about.ranked.body)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: copy.about.folk.heading })).toBeInTheDocument()
    expect(screen.getByText(copy.about.folk.body)).toBeInTheDocument()
  })

  it('renders the about essay — every section heading and paragraph from the gated copy', () => {
    render(<AboutPage />)

    expect(copy.about.essay.length).toBeGreaterThan(0)
    for (const section of copy.about.essay) {
      expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeInTheDocument()
      for (const paragraph of section.paragraphs) {
        expect(screen.getByText(paragraph)).toBeInTheDocument()
      }
    }
  })

  it('says yak2peak and the folk streams are paused, and hand-writes no stream schedule', () => {
    const essay = copy.about.essay.flatMap((section) => section.paragraphs).join(' ')

    expect(essay).toMatch(/\bpaused\b/)
    expect(essay).not.toMatch(/\b(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/)
    expect(essay).not.toMatch(/\bPM EST\b/)
    expect(essay).not.toMatch(/running right now/)
  })

  it('states the Camp Rockmont record as camper, cabin staff and director years', () => {
    const essay = copy.about.essay.flatMap((section) => section.paragraphs).join(' ')

    expect(essay).toContain('eight years as a camper, one as cabin staff, one as a director')
  })

  it('renders the photo band with meaningful, specific alt text', () => {
    render(<AboutPage />)

    const forest = screen.getByAltText(/forest/i)
    const tent = screen.getByAltText(/tent/i)
    const storm = screen.getByAltText(/storm/i)

    for (const image of [forest, tent, storm]) {
      expect(image).toBeInTheDocument()
      expect(image.getAttribute('alt')?.length ?? 0).toBeGreaterThan(MIN_MEANINGFUL_ALT_LENGTH)
    }
  })

  it('exposes page metadata from the gated copy source', () => {
    expect(metadata.title).toBe(copy.about.pageTitle)
    expect(metadata.description).toBe(copy.meta.about)
  })

  it('advertises its own url as canonical and og:url, not the home page', () => {
    expect(metadata.alternates?.canonical).toBe('https://carsickyak.crawfordyoung.dev/about')
    expect(metadata.openGraph).toMatchObject({
      url: 'https://carsickyak.crawfordyoung.dev/about',
      siteName: 'CarsickYak',
      images: ['/og.png'],
    })
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<AboutPage />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
