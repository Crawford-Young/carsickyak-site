'use client'

import { useTheme } from 'next-themes'

import { copy } from '@/lib/copy'
import { ThemeToggle as UiThemeToggle } from '@/lib/ui'

/** The ui toggle wired to next-themes, with the site's own label and phone touch size. */
export function ThemeToggle(): React.JSX.Element {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <UiThemeToggle
      theme={resolvedTheme}
      onThemeChange={setTheme}
      aria-label={copy.themeToggle.label}
      tooltip={copy.themeToggle.label}
      className="max-sm:min-h-[44px] max-sm:min-w-[44px]"
    />
  )
}
