import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

import { HomeIntro } from '@/components/home/home-intro'
import { copy } from '@/lib/copy'
import { TWITCH_CHANNEL_URL } from '@/lib/links'

describe('HomeIntro', () => {
  it('renders the gated section heading as a level-2 heading', () => {
    render(<HomeIntro />)

    expect(
      screen.getByRole('heading', { level: 2, name: copy.homeIntro.heading }),
    ).toBeInTheDocument()
  })

  it.each([
    ['/yak2peak', copy.homeIntro.yak2peakLabel],
    ['/covers', copy.homeIntro.coversLabel],
    ['/about', copy.homeIntro.aboutLabel],
  ])('links in-text to %s', (href, label) => {
    render(<HomeIntro />)

    expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
  })

  it('links to the Twitch channel in a new tab without leaking the opener', () => {
    render(<HomeIntro />)

    const twitch = screen.getByRole('link', { name: copy.homeIntro.twitchLabel })
    expect(twitch).toHaveAttribute('href', TWITCH_CHANNEL_URL)
    expect(twitch).toHaveAttribute('target', '_blank')
    expect(twitch).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('says yak2peak and the folk streams are paused, and hand-writes no stream schedule', () => {
    const { container } = render(<HomeIntro />)

    const text = container.textContent ?? ''
    expect(text).toMatch(/\bpaused\b/)
    expect(text).not.toMatch(/\b(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/)
    expect(text).not.toMatch(/\bPM EST\b|\d–\d+PM/)
    expect(text).not.toMatch(/on the schedule these days/)
  })

  it('renders every prose block of the gated copy', () => {
    const { container } = render(<HomeIntro />)

    const text = container.textContent ?? ''
    for (const block of [
      copy.homeIntro.origin,
      copy.homeIntro.stream,
      copy.homeIntro.sitePointer,
      copy.homeIntro.yak2peak,
      copy.homeIntro.covers,
      copy.homeIntro.about,
      copy.homeIntro.elsewhere,
    ]) {
      expect(text).toContain(block)
    }
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<HomeIntro />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
