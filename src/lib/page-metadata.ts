import type { Metadata } from 'next'

import { routeUrl } from '@/lib/site-routes'

export const SITE_NAME = 'CarsickYak'
export const SITE_OG_IMAGE = '/og.png'

export interface PageMetadataInput {
  readonly route: string
  /** Omitted on the home route, which keeps the root layout's default title. */
  readonly title?: string
  readonly description: string
}

/**
 * Per-route metadata: a canonical link and an og:url naming the page itself.
 * Next merges metadata shallowly, so a page's `openGraph` replaces the
 * layout's wholesale — this restates every field rather than just `url`.
 */
export function pageMetadata({ route, title, description }: PageMetadataInput): Metadata {
  const url = routeUrl(route)
  return {
    ...(title === undefined ? {} : { title }),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: title === undefined ? SITE_NAME : `${title} · ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [SITE_OG_IMAGE],
      type: 'website',
    },
  }
}
