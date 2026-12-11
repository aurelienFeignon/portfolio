/**
 * Le CV est servi, et n'est pas indexable.
 *
 * Ce test ne dépend d'aucun profil : il n'observe qu'une réponse HTTP. Il est
 * donc joué **une seule fois**, sur `desktop-chromium`, plutôt que quatre fois
 * pour le même résultat.
 *
 * Il tourne contre l'**image de production** dans `make ci` : c'est le seul
 * endroit où l'on constate ce que le serveur envoie réellement, plutôt que ce que
 * la configuration prétend.
 */
import { LOCALES } from '@/i18n/locales'
import { contactPath, resumeDownloadPath } from '@/routing/paths'

import { ORIGIN, sitemapPaths } from '../../support/sitemap'
import { expect, test } from '../../support/test'

// Les adresses que la page de contact lie (P10-08) : une seule construction.
const RESUMES = LOCALES.map(resumeDownloadPath)

test.describe('CV', () => {
  for (const path of RESUMES) {
    test(`${path} est servi en PDF`, async ({ request }) => {
      const response = await request.get(path)

      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toContain('application/pdf')
    })

    test(`${path} n’est pas indexable`, async ({ request }) => {
      const response = await request.get(path)

      // Un PDF indexé ressort seul dans les résultats, détaché du site qui lui
      // donne son contexte. Il reste accessible par lien et par e-mail.
      expect(response.headers()['x-robots-tag']).toContain('noindex')
    })
  }

  test('les pages du site, elles, restent indexables', async ({ request }) => {
    const response = await request.get('/fr')

    expect(response.headers()['x-robots-tag']).toBeUndefined()
  })

  test('le bouton de l’en-tête se LIT « Recevoir le CV » à l’écran, espace compris', async ({
    page,
  }) => {
    // ⛔ Le nom accessible était juste et l'écran affichait « Recevoir leCV » : dans un lien
    // flex, l'espace entre deux éléments n'est pas dessiné. `innerText` lit le rendu.
    await page.goto('/fr')
    const bouton = page.locator('header').getByRole('link', { name: 'Recevoir le CV' })
    expect(await bouton.evaluate((lien) => (lien as HTMLElement).innerText.trim())).toBe(
      'Recevoir le CV',
    )
  })
})

test('Contact figure au sitemap dans les deux langues, seules les URL de résultat sont hors index', async ({
  page,
  request,
}) => {
  const sitemap = await sitemapPaths(request)
  for (const locale of LOCALES) {
    const path = contactPath(locale)
    const canonical = `${ORIGIN}${path}`
    expect(sitemap).toContain(path)
    await page.goto(path)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical)
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0)
    for (const alternative of LOCALES) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${alternative}"]`),
      ).toHaveAttribute('href', `${ORIGIN}${contactPath(alternative)}`)
    }
    await page.goto(`${path}?envoi=sent`)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  }
})
