// @vitest-environment node
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { ADSENSE_ACCOUNT_META, ADSENSE_CLIENT_ID, ADSENSE_PUBLISHER_ID } from '@/lib/adsense'

const ADS_TXT_PATH = path.resolve(import.meta.dirname, '../../../public/ads.txt')

describe('adsense', () => {
  it('uses the publisher id that public/ads.txt declares', () => {
    const adsTxt = readFileSync(ADS_TXT_PATH, 'utf8')
    expect(adsTxt).toContain(`google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0`)
  })

  it('derives the ca- client id from the publisher id', () => {
    expect(ADSENSE_CLIENT_ID).toBe('ca-pub-4628379278051632')
  })

  it('exposes the site-verification meta tag Google reads', () => {
    expect(ADSENSE_ACCOUNT_META).toEqual({
      'google-adsense-account': 'ca-pub-4628379278051632',
    })
  })
})
