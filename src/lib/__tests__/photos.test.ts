import { describe, expect, it } from 'vitest'

import { copy } from '@/lib/copy'
import { hashedPhoto, photoGridSizes } from '@/lib/photos'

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

describe('photoGridSizes', () => {
  // The about grid's column is 229px from md up, and the viewport less its
  // 48px gutter on a phone. A portrait photo fills its 4:5 box by width.
  it.each(['/photos/cy-photo-misty-forest.jpeg', '/photos/cy-photo-storm-light.jpeg'])(
    'asks for no more than the column for the portrait %s',
    (src) => {
      expect(photoGridSizes(src)).toBe(
        '(min-width: 768px) 229px, (min-width: 640px) 33vw, calc(100vw - 48px)',
      )
    },
  )

  // object-cover crops a landscape photo's sides, so it needs more than the
  // column's width to stay sharp.
  it('leaves a landscape photo the wider slot', () => {
    expect(photoGridSizes('/photos/cy-photo-tent-sunrise.jpeg')).toBe(
      '(min-width: 640px) 33vw, 100vw',
    )
  })
})
