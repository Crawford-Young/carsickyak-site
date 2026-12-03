import { describe, expect, it } from 'vitest'

import { copy } from '@/lib/copy'
import { coverNoteFor, coverSongId } from '@/lib/cover-notes'

// The four cover titles live on /covers as of 2026-12-03, verbatim from the
// YouTube feed. Their casing of the cover tag differs on purpose: the matcher
// must not care.
const LIVE_COVER_TITLES = [
  'All the Debts I Owe - Caamp (Cover)',
  'All The Pretty Girls - Kaleo (cover)',
  'Cleopatra - The Lumineers (Cover)',
  'Sleep On The Floor - The Lumineers (Cover)',
] as const

describe('coverSongId', () => {
  it('turns "<song> - <artist> (Cover)" into a lowercase hyphenated id', () => {
    expect(coverSongId('Cleopatra - The Lumineers (Cover)')).toBe('cleopatra-the-lumineers')
  })

  it('ignores the casing of the title and of the cover tag', () => {
    const expected = 'all-the-pretty-girls-kaleo'
    expect(coverSongId('All The Pretty Girls - Kaleo (cover)')).toBe(expected)
    expect(coverSongId('All the Pretty Girls - Kaleo (Cover)')).toBe(expected)
    expect(coverSongId('ALL THE PRETTY GIRLS - KALEO (COVER)')).toBe(expected)
  })

  it('accepts a bracketed tag, a missing tag, other dashes, and stray spacing', () => {
    const expected = 'sleep-on-the-floor-the-lumineers'
    expect(coverSongId('Sleep On The Floor - The Lumineers [Cover]')).toBe(expected)
    expect(coverSongId('Sleep On The Floor - The Lumineers')).toBe(expected)
    expect(coverSongId('Sleep On The Floor – The Lumineers ( cover )')).toBe(expected)
    expect(coverSongId('  Sleep On The Floor  |  The Lumineers (Cover)  ')).toBe(expected)
  })

  it('drops hashtags appended to the title', () => {
    expect(coverSongId('Cleopatra - The Lumineers (Cover) #folk #guitar')).toBe(
      'cleopatra-the-lumineers',
    )
  })

  it('drops apostrophes instead of splitting the word on them', () => {
    expect(coverSongId("Ain't No Sunshine - Bill Withers (Cover)")).toBe(
      'aint-no-sunshine-bill-withers',
    )
    expect(coverSongId('Ain’t No Sunshine - Bill Withers (Cover)')).toBe(
      'aint-no-sunshine-bill-withers',
    )
  })

  it('folds accented letters to their base letter', () => {
    expect(coverSongId('Vor í Vaglaskógi - Kaleo (Cover)')).toBe('vor-i-vaglaskogi-kaleo')
  })

  it('keeps the word "cover" when it is part of the song name', () => {
    expect(coverSongId('Cover Me Up - Jason Isbell (Cover)')).toBe('cover-me-up-jason-isbell')
  })
})

describe('coverNoteFor', () => {
  it.each(LIVE_COVER_TITLES)('has a note for the live cover "%s"', (title) => {
    expect(coverNoteFor(title)).toEqual(expect.any(String))
  })

  it('returns the note keyed by the normalized song id', () => {
    expect(coverNoteFor('Cleopatra - The Lumineers (Cover)')).toBe(
      copy.coverNotes.songs['cleopatra-the-lumineers'],
    )
  })

  it('returns the same note for "(cover)" and "(Cover)" variants of one title', () => {
    const note = copy.coverNotes.songs['all-the-pretty-girls-kaleo']
    expect(coverNoteFor('All The Pretty Girls - Kaleo (cover)')).toBe(note)
    expect(coverNoteFor('All The Pretty Girls - Kaleo (Cover)')).toBe(note)
  })

  it('gives every live cover its own note', () => {
    const notes = new Set(LIVE_COVER_TITLES.map((title) => coverNoteFor(title)))
    expect(notes.size).toBe(LIVE_COVER_TITLES.length)
  })

  it('returns undefined for a new upload that has no note yet', () => {
    expect(coverNoteFor('Some Brand New Song - Someone (Cover)')).toBeUndefined()
  })

  it('returns undefined for an original, which is not a cover', () => {
    expect(
      coverNoteFor(
        'Paradise Falls (Original) #waterfall #summer #hiking #cliffjumping #music #nature #poetry',
      ),
    ).toBeUndefined()
  })

  it('never resolves a title to a built-in object property', () => {
    expect(coverNoteFor('Constructor (Cover)')).toBeUndefined()
    expect(coverNoteFor('toString')).toBeUndefined()
  })
})
