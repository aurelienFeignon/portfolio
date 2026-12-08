import {
  CANVAS,
  ecouterLesChunks,
  paliersAnnonces,
  PREMIERE_IMAGE_MS,
  RACINE,
} from '../../support/scene'
import { expect, test } from '../../support/test'

/**
 * P8-27 — les pages de lecture (contact, confidentialité) n'ont pas de carte : arrivé par elles,
 * rien de la 3D n'est chargé. Le palier est pourtant décidé et annoncé, comme partout ; le
 * canevas n'est rendu qu'à la première page qui porte une carte.
 *
 * ⭐ Le chemin de confidentialité est lu dans le pied de page, jamais écrit ici : c'est le lien
 * que le visiteur suit.
 */
test.describe('pages de lecture : aucune carte, aucun chunk 3D (P8-27)', () => {
  test('arrivé par le contact, rien de la 3D ; la carte vient avec la première page qui en porte une', async ({
    page,
  }) => {
    const aucunChunk3D = ecouterLesChunks(page)
    await page.goto('/fr/contact')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    // Le palier d'un ordinateur capable : décidé, mais rien de monté sur cette page.
    await expect.poll(() => paliersAnnonces(page)).not.toEqual([])
    expect(await paliersAnnonces(page)).not.toContain('scene:tier:none')
    await expect(page.locator(RACINE)).toHaveCount(0)
    await aucunChunk3D()

    // Une autre page de lecture, par le lien du pied de page : toujours rien.
    await page.getByRole('contentinfo').getByRole('link', { name: 'Confidentialité' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Confidentialité' })).toBeVisible()
    await expect(page.locator(RACINE)).toHaveCount(0)

    // L'accueil porte une carte : elle s'y monte, et s'y montre.
    await page.getByRole('link', { name: 'Vue d’ensemble' }).click()
    await expect(page.locator(CANVAS)).toHaveCount(1, { timeout: PREMIERE_IMAGE_MS })
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'true')
  })

  test('venu d’une page à carte, la scène reste montée mais cachée sur une page de lecture', async ({
    page,
  }) => {
    await page.goto('/fr')
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'true', {
      timeout: PREMIERE_IMAGE_MS,
    })

    await page.getByRole('contentinfo').getByRole('link', { name: 'Confidentialité' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Confidentialité' })).toBeVisible()
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'false')
  })
})
