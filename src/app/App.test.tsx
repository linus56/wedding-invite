import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

const doorsButton = () => screen.queryByRole('button', { name: 'Tap to open the invitation' })

afterEach(() => vi.useRealTimers())

describe('App', () => {
  it('starts behind shut doors', () => {
    render(<App />)
    expect(doorsButton()).toBeInTheDocument()
    expect(screen.getByLabelText('Wedding invitation')).toHaveAttribute('inert')
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('opens on a tap, then removes the doors', () => {
    vi.useFakeTimers()
    render(<App />)

    fireEvent.click(doorsButton()!)
    expect(screen.getByLabelText('Wedding invitation')).not.toHaveAttribute('inert')
    expect(document.body.style.overflow).toBe('')

    act(() => vi.runOnlyPendingTimers())
    expect(doorsButton()).not.toBeInTheDocument()
  })
})
