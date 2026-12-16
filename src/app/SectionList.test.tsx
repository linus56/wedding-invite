import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { SectionConfig } from '../config/types'
import { wedding } from '../config/wedding'
import { SectionList } from './SectionList'

const headings = (sections: SectionConfig[]) => {
  render(<SectionList wedding={{ ...wedding, sections }} />)
  return screen.queryAllByRole('heading').map((heading) => heading.textContent)
}

describe('SectionList', () => {
  it('shows sections in the order of the list', () => {
    expect(headings([{ type: 'venue' }, { type: 'hero' }])).toEqual(['కళ్యాణ వేదిక', 'Arjun & Lakshmi'])
  })

  it('leaves out a section that is not in the list', () => {
    const withoutVenue = wedding.sections.filter((section) => section.type !== 'venue')
    expect(headings(withoutVenue)).not.toContain('కళ్యాణ వేదిక')
  })
})
