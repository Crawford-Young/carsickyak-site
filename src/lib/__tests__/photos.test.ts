import { describe, expect, it } from 'vitest'

import { copy } from '@/lib/copy'
import { hashedPhoto } from '@/lib/photos'

describe('hashedPhoto', () => {
  // A photo missing from the map is still served, but with revalidate-every-visit
  // caching; this is the reminder to add its import.
  it('has a content-hashed import for every photo in copy', () => {
    for (const { src } of copy.about.photos) {
      expect(hashedPhoto(src)).not.toBe(src)
    }
  })

  it('passes an unknown path through so it still renders', () => {
    expect(hashedPhoto('/photos/not-imported.jpeg')).toBe('/photos/not-imported.jpeg')
  })
})
