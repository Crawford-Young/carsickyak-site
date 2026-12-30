'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSyncExternalStore } from 'react'

import { ThemeToggle } from '@/components/chrome/theme-toggle'
import { copy } from '@/lib/copy'

const MARK_SIZE_PX = 28
/** Tailwind's `max-sm`, where the links wrap onto a row below the toggle. */
const PHONE_QUERY = '(width < 40rem)'

function subscribeToPhoneWidth(onChange: () => void): () => void {
  const query = window.matchMedia(PHONE_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** False on the server and during hydration, then the viewport's answer. */
function useIsPhoneWidth(): boolean {
  return useSyncExternalStore(
    subscribeToPhoneWidth,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  )
}

function isActive(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/'
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteNav(): React.JSX.Element {
  const pathname = usePathname()
  const isPhone = useIsPhoneWidth()

  // Tab follows DOM order, so it has to match what each width shows: the toggle
  // is on the first row on phones and after the links on wider screens.
  const toggle = <ThemeToggle key="toggle" />
  const links = (
    <ul
      key="links"
      className="flex items-center gap-1 max-sm:order-last max-sm:-mx-2 max-sm:w-[calc(100%+0.5rem)] max-sm:flex-wrap max-sm:justify-between sm:gap-2"
    >
      {copy.nav.links.map((link) => {
        const active = isActive(pathname, link.href)
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'text-foreground focus-visible:ring-ring rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center max-sm:px-2'
                  : 'text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center max-sm:px-2'
              }
            >
              {link.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )

  // Large text makes the phone header taller. Pinned, it would cover too much of the
  // screen, so there it scrolls away. These rem follow the reader's text size: at 150%,
  // 19rem is 456px, a phone held upright, and 16rem is 384px, a phone on its side.
  return (
    <header className="bg-background/70 border-border/60 sticky top-0 z-40 border-b backdrop-blur-md max-sm:[@media(height<16rem)]:static [@media(width<19rem)]:static">
      <nav
        aria-label={copy.nav.primaryLabel}
        className="px-page mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 max-sm:h-auto max-sm:flex-wrap max-sm:gap-y-0 max-sm:py-2"
      >
        <Link
          href="/"
          className="focus-visible:ring-ring flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center"
        >
          <Image
            src="/brand/cy-mark-mono-dark.svg"
            alt=""
            width={MARK_SIZE_PX}
            height={MARK_SIZE_PX}
            className="dark:hidden forced-colors:hidden"
          />
          <Image
            src="/brand/cy-mark-mono-light.svg"
            alt=""
            width={MARK_SIZE_PX}
            height={MARK_SIZE_PX}
            className="hidden dark:block forced-colors:hidden!"
          />
          {/* The mark's fill is fixed; in forced colors it takes the palette's text color. */}
          <span
            aria-hidden="true"
            className="hidden size-7 flex-none bg-[CanvasText] forced-color-adjust-none [mask:url(/brand/cy-mark-mono-dark.svg)_center/contain_no-repeat] forced-colors:block"
          />
          <span className="font-serif text-lg font-semibold tracking-tight">{copy.nav.brand}</span>
        </Link>

        <div className="flex items-center gap-1 max-sm:contents sm:gap-2">
          {isPhone ? [toggle, links] : [links, toggle]}
        </div>
      </nav>
    </header>
  )
}
