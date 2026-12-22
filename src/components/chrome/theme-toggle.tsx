'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { copy } from '@/lib/copy'
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@/lib/ui'

/**
 * Flips between the light and dark class themes. The two glyphs are always in
 * the DOM and swapped by the `.dark` class (no mount guard, no hydration
 * mismatch) — the sun shows in light mode, the moon in dark.
 */
export function ThemeToggle(): React.JSX.Element {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={copy.themeToggle.label}
          className="max-sm:min-h-11 max-sm:min-w-11"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          <Sun aria-hidden className="size-5 dark:hidden" />
          <Moon aria-hidden className="hidden size-5 dark:block" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{copy.themeToggle.label}</TooltipContent>
    </Tooltip>
  )
}
