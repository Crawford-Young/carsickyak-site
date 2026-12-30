import type { Metadata } from 'next'
import Link from 'next/link'

import { copy } from '@/lib/copy'

export const metadata: Metadata = { title: copy.notFound.pageTitle }

export default function NotFound(): React.JSX.Element {
  return (
    <main
      id="main-content"
      className="px-page mx-auto flex w-full max-w-3xl flex-col items-center gap-6 py-24 text-center"
    >
      <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
        {copy.notFound.line}
      </h1>
      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground -my-0.5 inline-flex min-h-6 items-center text-sm font-medium underline-offset-4 transition-colors hover:underline pointer-coarse:-my-3 pointer-coarse:min-h-11"
      >
        {copy.notFound.homeLabel}
      </Link>
    </main>
  )
}
