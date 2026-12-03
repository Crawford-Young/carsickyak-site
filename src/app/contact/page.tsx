import type { Metadata } from 'next'
import Link from 'next/link'

import { copy } from '@/lib/copy'
import { CONTACT_EMAIL, SOCIALS } from '@/lib/links'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = pageMetadata({
  route: '/contact',
  title: copy.contact.pageTitle,
  description: copy.meta.contact,
})

const LINK_CLASS = 'text-foreground underline underline-offset-4'
const H2_CLASS = 'font-serif text-2xl font-semibold tracking-tight'

export default function ContactPage(): React.JSX.Element {
  const { contact } = copy
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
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
        <p className="mt-4 text-base leading-relaxed">{contact.scheduleIntro}</p>
        <ul
          aria-label={contact.scheduleHeading}
          className="mt-4 flex list-disc flex-col gap-2 pl-6 text-base leading-relaxed"
        >
          {contact.scheduleTimes.map((time) => (
            <li key={time}>{time}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className={H2_CLASS}>{contact.socialsHeading}</h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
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
