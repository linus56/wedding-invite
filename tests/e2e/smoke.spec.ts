import { expect, test } from '@playwright/test'

test('the page loads without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')

  await expect(page).toHaveTitle('Wedding Invitation')
  await expect(page.getByRole('main')).toBeAttached()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Arjun & Lakshmi')
  expect(errors).toEqual([])
})
