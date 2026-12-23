import { Inter, Fraunces } from 'next/font/google'

// next/font's class is unlayered, so these win over the ui package's defaults
// for the same two tokens, which sit in `@layer theme`. They replace the whole
// value, so each names its own generic fallback.
const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  fallback: ['system-ui', 'sans-serif'],
})

const fraunces = Fraunces({
  variable: '--font-serif',
  subsets: ['latin'],
  fallback: ['Georgia', 'serif'],
})

/** Class list for every `<html>` the app renders: root layout and global-error. */
export const fontVariables = `${inter.variable} ${fraunces.variable}`
