import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { openInvitation } from './open'

// Without motion everything is in its finished state, ready to be checked.
test.use({ contextOptions: { reducedMotion: 'reduce' } })

const problems = async (builder: AxeBuilder) =>
  (await builder.analyze()).violations.map(({ id, nodes }) => ({
    id,
    where: nodes.map((node) => node.target.join(' ')),
  }))

test('the doors and the invitation pass the accessibility checks', async ({ page }) => {
  await page.goto('/')
  expect(await problems(new AxeBuilder({ page }))).toEqual([])

  await openInvitation(page)
  // The map is Google's page, not ours.
  expect(await problems(new AxeBuilder({ page }).exclude('iframe'))).toEqual([])
})
