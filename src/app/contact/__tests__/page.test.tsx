import { render, screen, within } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

import ContactPage, { metadata } from '@/app/contact/page'
import { copy } from '@/lib/copy'
import { SOCIALS } from '@/lib/links'

describe('ContactPage', () => {
  it('renders the h1', () => {
    render(<ContactPage />)
    expect(screen.getByRole('heading', { name: 'contact', level: 1 })).toBeInTheDocument()
  })

  it('shows the address as visible text and as a mailto link', () => {
    render(<ContactPage />)
    const link = screen.getByRole('link', { name: 'hello@crawfordyoung.dev' })
    expect(link).toHaveAttribute('href', 'mailto:hello@crawfordyoung.dev')
  })

  it('states what the inbox is for and points privacy requests to /privacy', () => {
    render(<ContactPage />)
    expect(screen.getByText(/questions about the site or the channel/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'privacy policy' })).toHaveAttribute('href', '/privacy')
  })

  it('lists the three stream times', () => {
    render(<ContactPage />)
    const list = screen.getByRole('list', { name: 'stream schedule' })
    const items = within(list).getAllByRole('listitem')
    expect(items.map((i) => i.textContent)).toEqual([
      'Monday 8:00PM–10:00PM EST',
      'Wednesday 8:00PM–10:00PM EST',
      'Saturday 2:00PM–5:00PM EST',
    ])
  })

  it('links every social from the shared data source', () => {
    render(<ContactPage />)
    for (const social of SOCIALS) {
      expect(screen.getByRole('link', { name: social.label })).toHaveAttribute('href', social.href)
    }
  })

  it('has page metadata from copy', () => {
    expect(metadata.title).toBe(copy.contact.pageTitle)
    expect(metadata.description).toBe(copy.meta.contact)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<ContactPage />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
