import { expect, type Page } from '@playwright/test'

/** Taps the doors open and waits until they are gone. */
export async function openInvitation(page: Page) {
  const doors = page.getByRole('button', { name: /tap to open/i })
  await doors.click()
  await expect(doors).toHaveCount(0)
}
