import { describe, expect, it } from 'vitest'
import { directionsUrl } from './maps'

describe('directionsUrl', () => {
  it('searches Google Maps for the place', () => {
    expect(directionsUrl('Hall & Lawn, Hyderabad')).toBe(
      'https://www.google.com/maps/search/?api=1&query=Hall%20%26%20Lawn%2C%20Hyderabad',
    )
  })
})
