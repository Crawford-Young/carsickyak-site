import { Inter, Fraunces } from 'next/font/google'

// next/font's class is unlayered, so these win over the ui package's defaults
// for the same two tokens, which sit in `@layer theme`.
const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
})

const fraunces = Fraunces({
  variable: '--font-serif',
  subsets: ['latin'],
})

/** Class list for every `<html>` the app renders: root layout and global-error. */
export const fontVariables = `${inter.variable} ${fraunces.variable}`
