'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ThemeToggle } from '@/components/chrome/theme-toggle'
import { copy } from '@/lib/copy'
import { TooltipProvider } from '@/lib/ui'

const MARK_SIZE_PX = 28

function isActive(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/'
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteNav(): React.JSX.Element {
  const pathname = usePathname()

  return (
    <TooltipProvider>
      <header className="bg-background/70 border-border/60 sticky top-0 z-40 border-b backdrop-blur-md">
        <nav
          aria-label={copy.nav.primaryLabel}
          className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6 max-sm:h-auto max-sm:flex-wrap max-sm:gap-y-0 max-sm:py-2"
        >
          <Link
            href="/"
            className="focus-visible:ring-ring flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
          >
            <Image
              src="/brand/cy-mark-mono-dark.svg"
              alt=""
              width={MARK_SIZE_PX}
              height={MARK_SIZE_PX}
              className="dark:hidden"
            />
            <Image
              src="/brand/cy-mark-mono-light.svg"
              alt=""
              width={MARK_SIZE_PX}
              height={MARK_SIZE_PX}
              className="hidden dark:block"
            />
            <span className="font-serif text-lg font-semibold tracking-tight">
              {copy.nav.brand}
            </span>
          </Link>

          <div className="flex items-center gap-1 max-sm:contents sm:gap-2">
            <ul className="flex items-center gap-1 max-sm:order-last max-sm:-mx-2 max-sm:w-[calc(100%+0.5rem)] max-sm:justify-between sm:gap-2">
              {copy.nav.links.map((link) => {
                const active = isActive(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={
                        active
                          ? 'text-foreground focus-visible:ring-ring rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:px-2'
                          : 'text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:px-2'
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <ThemeToggle />
          </div>
        </nav>
      </header>
    </TooltipProvider>
  )
}
