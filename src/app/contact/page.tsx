import type { Metadata } from 'next'
import Link from 'next/link'

import { ScheduleStatus } from '@/components/contact/schedule-status'
import { copy } from '@/lib/copy'
import { CONTACT_EMAIL, SOCIALS } from '@/lib/links'
import { pageMetadata } from '@/lib/page-metadata'
import { STREAM_SCHEDULE } from '@/lib/stream-schedule'
import { narrowLabelClass } from '@/lib/tap-target'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  route: '/contact',
  title: copy.contact.pageTitle,
  description: copy.meta.contact,
})

const LINK_CLASS = 'text-foreground underline underline-offset-4'
// A link on its own line needs a 24px tap target, 44px on touch. The negative
// margin keeps the row its old height.
const SOCIAL_LINK_CLASS = cn(
  LINK_CLASS,
  'inline-flex min-h-6 min-w-6 items-center justify-center',
  'pointer-coarse:-my-2.5 pointer-coarse:min-h-11 pointer-coarse:min-w-11',
)
const H2_CLASS = 'font-serif text-2xl font-semibold tracking-tight'

export default function ContactPage(): React.JSX.Element {
  const { contact } = copy
  return (
    <main id="main-content" className="px-page mx-auto w-full max-w-3xl py-16">
      <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        {contact.pageTitle}
      </h1>

      <section className="mt-14">
        <h2 className={H2_CLASS}>{contact.emailLabel}</h2>
        <p className="mt-4 text-base leading-relaxed">
          {contact.emailLead}{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-4 text-base leading-relaxed">
          {contact.privacyLead}{' '}
          <Link href="/privacy" className={LINK_CLASS}>
            {contact.privacyLinkLabel}
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2_CLASS}>{contact.scheduleHeading}</h2>
        <ScheduleStatus schedule={STREAM_SCHEDULE} />
      </section>

      <section className="mt-12">
        <h2 className={H2_CLASS}>{contact.socialsHeading}</h2>
        {/* Wrapped rows need the wider gap on touch, or their 44px targets overlap. */}
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base pointer-coarse:gap-y-5">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(SOCIAL_LINK_CLASS, narrowLabelClass(social.label))}
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
