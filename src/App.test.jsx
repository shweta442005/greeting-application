import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('Greeting App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('displays "Enter Your Name" label when app loads', () => {
    render(<App />)
    expect(screen.getByText('Enter Your Name')).toBeInTheDocument()
  })

  it('displays text input with placeholder "Type your name here"', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('type', 'text')
  })

  it('displays "Greet" button', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /greet/i })).toBeInTheDocument()
  })

  it('does not display greeting message initially', () => {
    render(<App />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('displays "Hello" with entered name when Greet button is clicked', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    const button = screen.getByRole('button', { name: /greet/i })

    fireEvent.change(input, { target: { value: 'Alice' } })
    fireEvent.click(button)

    expect(screen.getByRole('status')).toHaveTextContent('Hello Alice')
  })

  it('displays "Hello there" when name is empty and Greet is clicked', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /greet/i })
    fireEvent.click(button)
    expect(screen.getByRole('status')).toHaveTextContent('Hello there')
  })

  it('displays greeting below the button after clicking', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    const button = screen.getByRole('button', { name: /greet/i })

    fireEvent.change(input, { target: { value: 'Bob' } })
    fireEvent.click(button)

    const greeting = screen.getByText('Hello Bob')
    expect(greeting).toBeInTheDocument()
    expect(greeting.classList.contains('greeting-display')).toBe(true)
  })

  it('updates greeting when name changes and button is clicked again', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    const button = screen.getByRole('button', { name: /greet/i })

    fireEvent.change(input, { target: { value: 'First' } })
    fireEvent.click(button)
    expect(screen.getByText('Hello First')).toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'Second' } })
    fireEvent.click(button)
    expect(screen.getByText('Hello Second')).toBeInTheDocument()
  })

  it('triggers animation when Greet button is clicked', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /greet/i })
    fireEvent.click(button)

    const animationLayer = document.querySelector('.animation-layer')
    expect(animationLayer).toBeInTheDocument()
  })

  it('renders exactly one animation type per click (confetti, party popper, or glowing burst)', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /greet/i })
    fireEvent.click(button)

    const hasConfetti = !!document.querySelector('.confetti-canvas')
    const hasPartyPopper = !!document.querySelector('.party-popper-container')
    const hasGlowingBurst = !!document.querySelector('.glowing-burst-container')

    const animationCount = [hasConfetti, hasPartyPopper, hasGlowingBurst].filter(Boolean).length
    expect(animationCount).toBe(1)
  })

  it('uses Enter key to trigger greet', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    fireEvent.change(input, { target: { value: 'EnterTest' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(screen.getByRole('status')).toHaveTextContent('Hello EnterTest')
  })
})
