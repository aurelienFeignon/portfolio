import { CANVAS, paliersAnnonces, PREMIERE_IMAGE_MS, RACINE } from '../../support/scene'
import { expect, test } from '../../support/test'

/**
 * D16 — la carte suit la largeur d'ordinateur (60rem), et pas seulement au chargement.
 *
 * Revue de P8-26 : la largeur lue une seule fois laissait deux défauts. Une fenêtre rétrécie
 * sous 60rem gardait une scène montée, sans cadre pour la découper ; un appareil chargé étroit
 * (tablette en portrait) puis élargi gardait le cadre d'ordinateur VIDE. Les deux sens sont joués.
 */
test.describe('la carte suit la largeur de la fenêtre (D16)', () => {
  test('chargée étroite puis élargie : la carte se monte', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 })
    await page.goto('/fr')
    await expect.poll(() => paliersAnnonces(page)).toEqual(['scene:tier:none'])
    await expect(page.locator(RACINE)).toHaveCount(0)

    await page.setViewportSize({ width: 1440, height: 900 })
    await expect(page.locator(CANVAS)).toHaveCount(1, { timeout: PREMIERE_IMAGE_MS })
  })

  test('montée puis rétrécie : la carte est cachée, puis revient — sans tomber en panne', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/fr')
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'true', {
      timeout: PREMIERE_IMAGE_MS,
    })

    await page.setViewportSize({ width: 800, height: 900 })
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'false')

    // ⛔ Le défaut trouvé ici : démontée au rétrécissement, la scène perdait son contexte, le
    // lisait comme une panne et ne revenait jamais. Elle doit revenir, montée et visible.
    await page.setViewportSize({ width: 1440, height: 900 })
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'true')
    await expect(page.locator(CANVAS)).toHaveCount(1)
  })
})
