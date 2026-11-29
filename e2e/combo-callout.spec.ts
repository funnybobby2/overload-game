import { test, expect } from '@playwright/test'

test('quand un bot joue un combo, une bulle « Combo de X ! » apparaît', async ({ page }) => {
  test.setTimeout(20000)
  await page.goto('/')
  await page.waitForFunction(() => typeof window.__testSetup === 'function')

  await page.evaluate(() => {
    window.__testSetup({
      playerCount: 2,
      activeColor: 'green',
      revealedCard: { type: 'overload' },
      discardPile: [{ color: 'green', value: 5 }],
      players: [
        { gauge: 0, hand: [{ color: 'blue', value: 2 }, { color: 'red', value: 4 }, { color: 'pink', value: 7 }] },
        { gauge: 0, hand: [{ color: 'green', value: 10 }, { color: 'yellow', value: 10 }, { color: 'red', value: 3 }, { color: 'blue', value: 6 }] },
      ],
      currentPlayerIndex: 1,
    })
  })

  await page.getByRole('button', { name: 'Suivant' }).click()

  const callout = page.getByRole('alert', { name: 'Joueur 2 : combo de 10 !' })
  await expect(callout).toBeVisible({ timeout: 8000 })
  await callout.screenshot({ path: `${process.env.TEMP}/shot/callout.png` }).catch(() => {})
  await expect(callout).toBeHidden({ timeout: 4000 })
})

test('la bulle de combo reste visible et animée même quand les animations sont réduites', async ({ page }) => {
  test.setTimeout(20000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForFunction(() => typeof window.__testSetup === 'function')

  await page.evaluate(() => {
    window.__testSetup({
      playerCount: 2,
      activeColor: 'green',
      revealedCard: { type: 'overload' },
      discardPile: [{ color: 'green', value: 5 }],
      players: [
        { gauge: 0, hand: [{ color: 'blue', value: 2 }, { color: 'red', value: 4 }, { color: 'pink', value: 7 }] },
        { gauge: 0, hand: [{ color: 'green', value: 8 }, { color: 'yellow', value: 8 }, { color: 'red', value: 3 }, { color: 'blue', value: 6 }] },
      ],
      currentPlayerIndex: 1,
    })
  })

  await page.getByRole('button', { name: 'Suivant' }).click()

  const callout = page.getByRole('alert', { name: 'Joueur 2 : combo de 8 !' })
  await expect(callout).toBeVisible()
  // Une animation coupée net ne doit pas laisser la bulle transparente
  await expect(callout).toHaveCSS('opacity', '1')
  // Le pop et le tremblement sont conservés malgré la préférence système
  await expect(callout).toHaveCSS('animation-duration', '2.6s')
  await expect(callout.locator('img')).toHaveCSS('animation-duration', '0.32s')
  await expect(callout.locator('img')).toHaveCSS('animation-iteration-count', 'infinite')
})
