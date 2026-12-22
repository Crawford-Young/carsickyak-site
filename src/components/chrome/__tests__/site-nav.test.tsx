import { act, render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { pathnameMock } = vi.hoisted(() => ({ pathnameMock: vi.fn() }))

vi.mock('next/navigation', () => ({
  usePathname: () => pathnameMock(),
}))

vi.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: 'light', setTheme: vi.fn() }),
}))

import { SiteNav } from '@/components/chrome/site-nav'
import { copy } from '@/lib/copy'

/** A matchMedia whose phone-width answer the test controls and can flip. */
function stubViewport(initiallyPhone: boolean): (phone: boolean) => void {
  let matches = initiallyPhone
  const listeners = new Set<() => void>()
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      get matches() {
        return matches
      },
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    })),
  )
  return (phone) => {
    matches = phone
    listeners.forEach((listener) => listener())
  }
}

/** True when the toggle precedes the link list in DOM (and so in Tab) order. */
function toggleComesFirst(): boolean {
  const toggle = screen.getByRole('button', { name: /theme/i })
  return Boolean(
    toggle.compareDocumentPosition(screen.getByRole('list')) & Node.DOCUMENT_POSITION_FOLLOWING,
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  pathnameMock.mockReturnValue('/')
  stubViewport(false)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('SiteNav', () => {
  it('renders all four primary nav links with their routes', () => {
    render(<SiteNav />)

    expect(screen.getByRole('link', { name: 'home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'yak2peak' })).toHaveAttribute('href', '/yak2peak')
    expect(screen.getByRole('link', { name: 'about' })).toHaveAttribute('href', '/about')
    expect(screen.getByRole('link', { name: 'covers' })).toHaveAttribute('href', '/covers')
  })

  it('marks the home link current when on the home route', () => {
    pathnameMock.mockReturnValue('/')

    render(<SiteNav />)

    expect(screen.getByRole('link', { name: 'home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'yak2peak' })).not.toHaveAttribute('aria-current')
  })

  it('marks a section link current when on that section route', () => {
    pathnameMock.mockReturnValue('/yak2peak')

    render(<SiteNav />)

    expect(screen.getByRole('link', { name: 'yak2peak' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'home' })).not.toHaveAttribute('aria-current')
  })

  it('marks a section link current when on a nested route under it', () => {
    pathnameMock.mockReturnValue('/yak2peak/season-1')

    render(<SiteNav />)

    expect(screen.getByRole('link', { name: 'yak2peak' })).toHaveAttribute('aria-current', 'page')
  })

  it('renders the brand lockup linking home, labeled nav, and the theme toggle', () => {
    render(<SiteNav />)

    expect(screen.getByRole('navigation', { name: copy.nav.primaryLabel })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /carsickyak/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('button', { name: /theme/i })).toBeInTheDocument()
  })

  it('puts the toggle after the links on wide screens', () => {
    render(<SiteNav />)

    expect(toggleComesFirst()).toBe(false)
  })

  it('puts the toggle before the links on phones, where it sits on the row above', () => {
    stubViewport(true)

    render(<SiteNav />)

    expect(toggleComesFirst()).toBe(true)
    expect(screen.getAllByRole('button', { name: /theme/i })).toHaveLength(1)
  })

  it('reorders when the viewport crosses the breakpoint', () => {
    const setPhone = stubViewport(false)
    render(<SiteNav />)

    act(() => setPhone(true))

    expect(toggleComesFirst()).toBe(true)
  })

  it('server-renders the wide-screen order', () => {
    stubViewport(true)

    const html = renderToString(<SiteNav />)

    expect(html.indexOf('<ul')).toBeLessThan(html.indexOf('<button'))
  })

  it('swaps in a system-colored mark in forced colors', () => {
    const { container } = render(<SiteNav />)

    for (const image of container.querySelectorAll('img')) {
      expect(image.className).toContain('forced-colors:hidden')
    }
    expect(container.querySelector('[aria-hidden="true"].forced-colors\\:block')).toHaveClass(
      'bg-[CanvasText]',
      'forced-color-adjust-none',
    )
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<SiteNav />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
