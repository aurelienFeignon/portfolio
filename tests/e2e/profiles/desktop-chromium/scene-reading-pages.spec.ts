import { privacyPath } from '../../../../src/routing/paths'

import {
  CANVAS,
  ecouterLesChunks,
  paliersAnnonces,
  PREMIERE_IMAGE_MS,
  RACINE,
} from '../../support/scene'
import { expect, test } from '../../support/test'

test.describe('carte sur le contact et la confidentialité', () => {
  test('la carte est visible en arrivant directement sur le contact', async ({ page }) => {
    await page.goto('/fr/contact')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('textbox', { name: /e-mail|courriel/i })).toBeEditable()
    await expect(page.locator(CANVAS)).toHaveCount(1, { timeout: PREMIERE_IMAGE_MS })
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'true')
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-focus', 'overview')
  })

  test('le même canvas reste monté de l’accueil au contact et au retour', async ({ page }) => {
    await page.goto('/fr')
    const canvas = page.locator(CANVAS)
    await expect(canvas).toBeAttached({ timeout: PREMIERE_IMAGE_MS })
    await canvas.evaluate((element) => element.setAttribute('data-temoin', 'meme-canvas'))
    const memeCanvas = page.locator(`${CANVAS}[data-temoin="meme-canvas"]`)

    await page.getByRole('banner').getByRole('link', { name: 'Recevoir le CV' }).click()
    await expect(page).toHaveURL(/\/fr\/contact$/)
    await expect(memeCanvas).toBeAttached()
    await expect(page.getByRole('textbox', { name: 'Adresse e-mail' })).toBeEditable()

    await page.getByRole('main').getByRole('link', { name: 'Vue d’ensemble' }).click()
    await expect(page).toHaveURL(/\/fr$/)
    await expect(memeCanvas).toBeAttached()
    await expect(page.locator(RACINE)).toHaveAttribute('data-scene-visible', 'true')
  })

  test('arrivé sur la confidentialité, la 3D attend une page avec une carte', async ({ page }) => {
    const aucunChunk3D = ecouterLesChunks(page)
    await page.goto(privacyPath('fr'))
    await expect(page.getByRole('heading', { level: 1, name: 'Confidentialité' })).toBeVisible()
    await expect.poll(() => paliersAnnonces(page)).not.toEqual([])
    expect(await paliersAnnonces(page)).not.toContain('scene:tier:none')
    await expect(page.locator(RACINE)).toHaveCount(0)
    await aucunChunk3D()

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
