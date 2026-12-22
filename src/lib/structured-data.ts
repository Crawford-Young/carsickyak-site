import { copy } from '@/lib/copy'
import { SOCIALS } from '@/lib/links'
import { SITE_NAME } from '@/lib/page-metadata'
import { SITE_URL } from '@/lib/site-routes'

/** The square mark in `public/`, used as the creator's image. */
const PROFILE_IMAGE_PATH = '/icon-512.png'

/** schema.org `ProfilePage` for the home page: published facts only. */
export function buildProfileJsonLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL,
    mainEntity: {
      '@type': 'Person',
      name: SITE_NAME,
      description: copy.meta.home,
      url: SITE_URL,
      image: `${SITE_URL}${PROFILE_IMAGE_PATH}`,
      sameAs: SOCIALS.map((social) => social.href),
    },
  }
}

/** JSON for an inline script element: `<` is escaped so no value can close it. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
