import { render, screen } from '@testing-library/react'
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

  it('says yak2peak and the folk streams are paused instead of listing a schedule', () => {
    render(<ContactPage />)
    expect(screen.getByRole('heading', { name: 'stream schedule', level: 2 })).toBeInTheDocument()
    expect(screen.getByText('yak2peak and the folk streams are on pause.')).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'stream schedule' })).not.toBeInTheDocument()
    expect(screen.queryByText(/8:00PM/)).not.toBeInTheDocument()
  })

  it('keeps twitch reachable through the socials while paused', () => {
    render(<ContactPage />)
    expect(screen.getByRole('link', { name: 'twitch' })).toHaveAttribute(
      'href',
      'https://twitch.tv/carsickyak',
    )
  })

  it('links every social from the shared data source', () => {
    render(<ContactPage />)
    for (const social of SOCIALS) {
      expect(screen.getByRole('link', { name: social.label })).toHaveAttribute('href', social.href)
    }
  })

  it('delivers what the page description promises: an email link and social links', () => {
    render(<ContactPage />)
    expect(screen.getByRole('link', { name: /@/ })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:/),
    )
    expect(screen.getByRole('heading', { name: 'elsewhere', level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'twitch' })).toBeInTheDocument()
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
