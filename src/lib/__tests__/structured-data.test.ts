import { describe, expect, it } from 'vitest'

import { copy } from '@/lib/copy'
import { buildProfileJsonLd, serializeJsonLd } from '@/lib/structured-data'

describe('structured data', () => {
  it('describes the creator profile using only published facts', () => {
    expect(buildProfileJsonLd()).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: 'https://carsickyak.crawfordyoung.dev',
      mainEntity: {
        '@type': 'Person',
        name: 'CarsickYak',
        description: copy.meta.home,
        url: 'https://carsickyak.crawfordyoung.dev',
        image: 'https://carsickyak.crawfordyoung.dev/icon-512.png',
        sameAs: [
          'https://twitch.tv/carsickyak',
          'https://www.youtube.com/@CarsickYak',
          'https://www.instagram.com/carsickyak/',
          'https://www.tiktok.com/@carsick_yak',
          'https://www.threads.net/@carsickyak',
          'https://x.com/CarsickYak',
        ],
      },
    })
  })

  it('escapes < so a value can never close the script element', () => {
    const serialized = serializeJsonLd({ name: '</script><script>alert(1)' })

    expect(serialized).not.toContain('<')
    expect(JSON.parse(serialized)).toEqual({ name: '</script><script>alert(1)' })
  })
})
