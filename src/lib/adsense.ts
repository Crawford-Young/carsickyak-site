/**
 * The AdSense publisher id, once. `public/ads.txt` carries the same id and a
 * unit test reads that file so the two can't drift. Only the site-verification
 * meta tag consumes it today — no ad units, so no loader script.
 */
export const ADSENSE_PUBLISHER_ID = 'pub-4628379278051632'

export const ADSENSE_CLIENT_ID = `ca-${ADSENSE_PUBLISHER_ID}`

/** Spread into the root layout's `metadata.other`. */
export const ADSENSE_ACCOUNT_META: Readonly<Record<string, string>> = {
  'google-adsense-account': ADSENSE_CLIENT_ID,
}
