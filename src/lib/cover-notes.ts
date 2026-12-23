import { copy } from '@/lib/copy'

// "(Cover)", "[cover]", "( COVER )" — the tag only, so a song named
// "Cover Me Up" keeps its first word.
const COVER_TAG_PATTERN = /[([]\s*cover\s*[)\]]/giu
const HASHTAG_PATTERN = /#[\p{L}\p{N}_]+/gu
const APOSTROPHE_PATTERN = /['’]/gu
const COMBINING_MARK_PATTERN = /\p{M}/gu
const SEPARATOR_RUN_PATTERN = /[^\p{L}\p{N}]+/gu
const EDGE_HYPHEN_PATTERN = /^-+|-+$/gu

// A Map, not a property lookup on the copy object, so a title that
// normalizes to "constructor" or "tostring" can never hit a prototype member.
const NOTES_BY_SONG_ID: ReadonlyMap<string, string> = new Map(Object.entries(copy.coverNotes.songs))

/**
 * Normalizes a cover video's title to the song id `copy.coverNotes.songs`
 * is keyed by: "Cleopatra - The Lumineers (Cover)" → "cleopatra-the-lumineers".
 * Case, the cover tag, hashtags, apostrophes, accents and separator style
 * all drop out, so title variants of one upload resolve to one id.
 */
export function coverSongId(title: string): string {
  return title
    .replace(COVER_TAG_PATTERN, ' ')
    .replace(HASHTAG_PATTERN, ' ')
    .replace(APOSTROPHE_PATTERN, '')
    .normalize('NFD')
    .replace(COMBINING_MARK_PATTERN, '')
    .toLowerCase()
    .replace(SEPARATOR_RUN_PATTERN, '-')
    .replace(EDGE_HYPHEN_PATTERN, '')
}

/** The owner's note for a cover, or `undefined` when the song has none yet. */
export function coverNoteFor(title: string): string | undefined {
  return NOTES_BY_SONG_ID.get(coverSongId(title))
}
