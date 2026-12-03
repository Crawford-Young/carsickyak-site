/**
 * Canonical external destination URLs shared across components, so a channel
 * move is a one-line change. Pure module (no env, no server-only) — safe to
 * import from client and server components alike.
 */
export const TWITCH_CHANNEL_URL = 'https://twitch.tv/carsickyak'
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@CarsickYak'
export const CONTACT_EMAIL = 'hello@crawfordyoung.dev'

export interface SocialLink {
  readonly label: string
  readonly href: string
}

export const SOCIALS: readonly SocialLink[] = [
  { label: 'twitch', href: TWITCH_CHANNEL_URL },
  { label: 'youtube', href: YOUTUBE_CHANNEL_URL },
  { label: 'instagram', href: 'https://www.instagram.com/carsickyak/' },
  { label: 'tiktok', href: 'https://www.tiktok.com/@carsick_yak' },
  { label: 'threads', href: 'https://www.threads.net/@carsickyak' },
  { label: 'x', href: 'https://x.com/CarsickYak' },
]
