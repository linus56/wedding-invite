import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ArchFrame } from './ArchFrame'
import { Button } from './Button'

describe('Button', () => {
  it('is a button by default and a link when it has an address', () => {
    render(
      <>
        <Button>Add to calendar</Button>
        <Button href="https://example.com">Directions</Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'Add to calendar' })).toHaveAttribute(
      'type',
      'button',
    )
    expect(screen.getByRole('link', { name: 'Directions' })).toHaveAttribute(
      'href',
      'https://example.com',
    )
  })
})

describe('ArchFrame', () => {
  it('shows a placeholder until there is a photo', () => {
    const { rerender } = render(<ArchFrame label="Seven steps" />)
    expect(screen.getByText('Seven steps photo')).toBeInTheDocument()

    rerender(<ArchFrame label="Seven steps" src="/photo.jpg" />)
    expect(screen.getByRole('img', { name: 'Seven steps' })).toHaveAttribute('src', '/photo.jpg')
  })
})
