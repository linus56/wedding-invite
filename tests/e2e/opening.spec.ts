import { expect, test } from '@playwright/test'
import { openInvitation } from './open'

test('the page scrolls to the welcome, then the countdown, by itself', async ({ page }) => {
  // The whole sequence takes about twenty seconds.
  test.setTimeout(60_000)
  await page.goto('/')
  await openInvitation(page)

  await expect(page.getByRole('heading', { name: 'సాదర ఆహ్వానం' })).toBeInViewport({
    timeout: 15_000,
  })
  await expect(page.getByRole('timer')).toBeInViewport({ timeout: 15_000 })
})
