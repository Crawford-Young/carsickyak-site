import { Inter, Fraunces } from 'next/font/google'

// The variables carry their own names on purpose: the ui package sets
// --font-sans and --font-serif itself and would override next/font's.
// globals.css maps these onto those two tokens.
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
})

/** Class list for every `<html>` the app renders: root layout and global-error. */
export const fontVariables = `${inter.variable} ${fraunces.variable}`
