/**
 * Captures pour la comparaison avec les maquettes D15 — TEMPORAIRE, branche
 * `chore/comparaison-maquettes`, jamais fusionnée. Chaque capture est jointe au rapport
 * Playwright, que la CI publie (`playwright-report`).
 */
import { expect, test } from '../../support/test'

const CAPTURES = [
  { nom: 'accueil-1440', chemin: '/fr', width: 1440, height: 900 },
  { nom: 'augure-1440', chemin: '/fr/experiences/augure', width: 1440, height: 900 },
  { nom: 'experiences-1440', chemin: '/fr/experiences', width: 1440, height: 900 },
  { nom: 'accueil-390', chemin: '/fr', width: 390, height: 844 },
  { nom: 'augure-390', chemin: '/fr/experiences/augure', width: 390, height: 844 },
]

test.describe('comparaison avec les maquettes', () => {
  for (const { nom, chemin, width, height } of CAPTURES) {
    test(nom, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height })
      await page.goto(chemin)
      await expect(page.locator('h1')).toBeVisible()
      // La scène et les animations d'accueil (démarrage 1,2 s, déchiffrage) ont le temps de finir.
      await page.waitForTimeout(4000)
      await testInfo.attach(nom, {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png',
      })
    })
  }
})
