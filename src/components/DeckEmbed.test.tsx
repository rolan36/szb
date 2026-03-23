import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DeckEmbed } from './DeckEmbed'

describe('DeckEmbed', () => {
  it('renders iframe with correct src', () => {
    const deckCode = '1.7.test'
    render(<DeckEmbed deckCode={deckCode} />)
    const iframe = screen.getByTitle('Shadowverse Deck')
    expect(iframe).toBeInTheDocument()
    expect(iframe).toHaveAttribute('src', expect.stringContaining('shadowverse-planetarium.cn'))
  })

  it('renders with default height', () => {
    const deckCode = '1.7.test'
    render(<DeckEmbed deckCode={deckCode} />)
    const iframe = screen.getByTitle('Shadowverse Deck')
    expect(iframe).toHaveAttribute('height', '650')
  })

  it('renders with custom height', () => {
    const deckCode = '1.7.test'
    render(<DeckEmbed deckCode={deckCode} height={500} />)
    const iframe = screen.getByTitle('Shadowverse Deck')
    expect(iframe).toHaveAttribute('height', '500')
  })

  it('renders portal link', () => {
    const deckCode = '1.7.test'
    render(<DeckEmbed deckCode={deckCode} />)
    const link = screen.getByText(/shadowverse-portal/)
    expect(link).toBeInTheDocument()
  })

  it('renders copy button', () => {
    const deckCode = '1.7.test'
    render(<DeckEmbed deckCode={deckCode} />)
    const button = screen.getByText('复制牌组代码')
    expect(button).toBeInTheDocument()
  })
})
