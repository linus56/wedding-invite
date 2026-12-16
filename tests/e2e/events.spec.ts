import { expect, test } from '@playwright/test'
import { openInvitation } from './open'

// Without motion the page holds still, so the buttons can be tested on their own.
test.use({ contextOptions: { reducedMotion: 'reduce' } })

test('a guest can save an event and get directions', async ({ page }) => {
  await page.goto('/')
  await openInvitation(page)

  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Add to calendar' }).first().click()
  expect((await download).suggestedFilename()).toBe('haldi.ics')

  await expect(page.getByRole('link', { name: 'Directions', exact: true }).first()).toHaveAttribute(
    'href',
    /^https:\/\/www\.google\.com\/maps/,
  )
  await expect(page.getByTitle(/^Map of/)).toBeAttached()
})
