import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LiveBadge } from '@/components/live/live-badge'
import { copy } from '@/lib/copy'
import type { LiveStatus } from '@/lib/twitch'

const TWITCH_CHANNEL_URL = 'https://twitch.tv/carsickyak'

describe('LiveBadge', () => {
  it('renders the live state with an ember dot, label, and Twitch link', () => {
    const status: LiveStatus = {
      live: true,
      title: 'Chill kayak stream',
      gameName: 'Just Chatting',
      startedAt: '2026-07-24T10:00:00Z',
    }

    render(<LiveBadge status={status} />)

    const link = screen.getByRole('link', { name: /live/i })
    expect(link).toHaveAttribute('href', TWITCH_CHANNEL_URL)
    expect(link).toHaveTextContent(copy.live.liveLabel)
    const dot = link.querySelector('[aria-hidden]')
    expect(dot).toHaveClass('bg-ember')
  })

  it('renders the offline state with a quiet label', () => {
    const status: LiveStatus = { live: false }

    render(<LiveBadge status={status} />)

    expect(screen.getByText('offline on Twitch')).toBeInTheDocument()
    expect(screen.queryByText(/back soon/)).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
