import { CANVAS, ecouterLesChunks, paliersAnnonces, RACINE } from '../../support/scene'
import { detailPath } from '../../support/sitemap'
import { expect, test } from '../../support/test'

/**
 * D16 (2026-12-08) — **aucune carte 3D sur téléphone**, décision de l'utilisateur.
 *
 * Sous 60rem, la mise en page mobile décide le palier `none` (`capability/resolve.ts`) : ni
 * canvas, ni contexte WebGL, ni octet de three ou du plan de la carte. Ce fichier le prouve sur
 * un vrai moteur mobile, à l'accueil — la seule page qui portait une carte sur mobile — et sur
 * une fiche d'expérience, qui en porte une sur ordinateur (déduite du sitemap : un test ne nomme
 * jamais une entité du contenu).
 *
 * ⭐ Même preuve que `no-webgl/scene-absente.spec.ts`, pour une autre raison : la décision est
 * **annoncée** (`scene:tier:none`), et le chunk de three n'est même pas demandé.
 */
test.describe('sur téléphone, la carte 3D ne se charge pas', () => {
  test('accueil et fiche : aucun canvas, aucun chunk 3D, palier « none » annoncé', async ({
    page,
    request,
  }) => {
    const aucunChunk3D = ecouterLesChunks(page)
    for (const chemin of ['/fr', await detailPath(request, 'en', 'experiences')]) {
      await page.goto(chemin)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

      // ⭐ Attendre la DÉCISION, posée après l'`idle`, plutôt qu'un délai fixe : sans elle, les
      // contrôles d'absence passeraient avant même que le montage ait pu avoir lieu.
      await expect.poll(() => paliersAnnonces(page)).toEqual(['scene:tier:none'])

      await expect(page.locator(CANVAS)).toHaveCount(0)
      await expect(page.locator(RACINE)).toHaveCount(0)
    }
    await aucunChunk3D()
  })
})
