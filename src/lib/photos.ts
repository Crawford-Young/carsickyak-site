/// <reference types="next/image-types/global" />
// The reference is for `tsc` on a fresh checkout: next-env.d.ts is gitignored.
import type { StaticImageData } from 'next/image'

import mistyForest from '../../public/photos/cy-photo-misty-forest.jpeg'
import ridgelineSunrise from '../../public/photos/cy-photo-ridgeline-sunrise.jpeg'
import stormLight from '../../public/photos/cy-photo-storm-light.jpeg'
import tentSunrise from '../../public/photos/cy-photo-tent-sunrise.jpeg'

// Keyed by public path, the form `copy.ts` uses. A static import is served under
// a content-hashed url, so it can be cached forever and a replaced file gets a
// new url.
const HASHED_PHOTOS: Readonly<Record<string, StaticImageData>> = {
  '/photos/cy-photo-misty-forest.jpeg': mistyForest,
  '/photos/cy-photo-ridgeline-sunrise.jpeg': ridgelineSunrise,
  '/photos/cy-photo-storm-light.jpeg': stormLight,
  '/photos/cy-photo-tent-sunrise.jpeg': tentSunrise,
}

export function hashedPhoto(src: string): StaticImageData | string {
  return HASHED_PHOTOS[src] ?? src
}

// Portrait once the camera's rotation is applied. The imports above report the
// unrotated size, so this cannot be read off them.
const PORTRAIT_PHOTOS: ReadonlySet<string> = new Set([
  '/photos/cy-photo-misty-forest.jpeg',
  '/photos/cy-photo-storm-light.jpeg',
])

/**
 * `sizes` for the about page's 4:5 photo grid. A portrait photo fills its box
 * by width, so it asks for the column exactly. object-cover crops a landscape
 * photo's sides, so it keeps the wider slot.
 */
export function photoGridSizes(src: string): string {
  return PORTRAIT_PHOTOS.has(src)
    ? '(min-width: 768px) 229px, (min-width: 640px) 33vw, calc(100vw - 48px)'
    : '(min-width: 640px) 33vw, 100vw'
}
