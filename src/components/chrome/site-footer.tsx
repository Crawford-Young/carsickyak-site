import Image from 'next/image'
import Link from 'next/link'

import { copy } from '@/lib/copy'
import { SOCIALS } from '@/lib/links'
import { narrowLabelClass } from '@/lib/tap-target'
import { Separator } from '@/lib/ui'
import { cn } from '@/lib/utils'

const WATERMARK_SIZE_PX = 64
const PORTFOLIO_URL = 'https://crawfordyoung.dev'

// 24px tap targets, 44px on touch and on phones. From sm up the negative margin
// keeps each row the height of its text.
const TAP_TARGET_CLASS = cn(
  'inline-flex min-h-6 min-w-6 items-center justify-center max-sm:min-h-11',
  'pointer-coarse:min-h-11 pointer-coarse:min-w-11',
  'sm:-my-0.5 sm:pointer-coarse:-my-3',
)
const FOOTER_TEXT_LINK_CLASS = cn(
  'hover:text-foreground focus-visible:ring-ring rounded underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
  TAP_TARGET_CLASS,
)

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className="border-border/60 mt-24 border-t">
      <div className="px-page mx-auto flex max-w-5xl flex-col items-center gap-8 py-14 text-center">
        <nav aria-label={copy.sections.socials} className="flex flex-col items-center gap-3">
          <h2 className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
            {copy.sections.socials}
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
                    TAP_TARGET_CLASS,
                    narrowLabelClass(social.label),
                  )}
                >
                  {social.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Image
          src="/brand/cy-mark-mono-dark.svg"
          alt=""
          width={WATERMARK_SIZE_PX}
          height={WATERMARK_SIZE_PX}
          className="opacity-10 dark:hidden"
        />
        <Image
          src="/brand/cy-mark-mono-light.svg"
          alt=""
          width={WATERMARK_SIZE_PX}
          height={WATERMARK_SIZE_PX}
          className="hidden opacity-10 dark:block"
        />

        <Separator className="max-w-xs" />

        {/*
          The privacy link sits in this paragraph rather than its own <nav>: a
          second navigation landmark in one footer is an axe smell and breaks
          strict-mode getByRole('navigation') in the e2e suite.
        */}
        <p className="text-muted-foreground flex flex-wrap items-center justify-center gap-4 gap-y-2 text-sm">
          <Link
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={FOOTER_TEXT_LINK_CLASS}
          >
            {copy.footer.attribution}
          </Link>
          <Link href="/privacy" className={FOOTER_TEXT_LINK_CLASS}>
            {copy.footer.privacyLabel}
          </Link>
          <Link href="/contact" className={FOOTER_TEXT_LINK_CLASS}>
            {copy.footer.contactLabel}
          </Link>
        </p>
      </div>
    </footer>
  )
}
