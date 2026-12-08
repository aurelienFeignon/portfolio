import { sitemapPaths } from '../../support/sitemap'
import { expect, test } from '../../support/test'

/**
 * Tout lien qui quitte le portfolio s'ouvre dans un nouvel onglet (demande de l'utilisateur,
 * 2026-12-08, `src/ui/external-link.ts`) : le site reste ouvert derrière.
 *
 * ⭐ Le garde lit les liens rendus, sur chaque page du sitemap en français et sur le contact
 * (hors sitemap) : un lien externe ajouté demain — dans une page, un composant ou un contenu —
 * est vu sans que ce fichier le connaisse. Aucune adresse n'y est écrite.
 * ⛔ `mailto:` est exclu : il ouvre la messagerie, pas une page.
 */
test('les liens externes s’ouvrent dans un nouvel onglet, sans prise sur le site', async ({
  page,
  request,
}) => {
  test.slow()
  const chemins = [
    ...(await sitemapPaths(request)).filter((chemin) => chemin.startsWith('/fr')),
    '/fr/contact',
  ]
  let externes = 0

  for (const chemin of chemins) {
    await page.goto(chemin)
    const liens = await page.locator('a[href]').evaluateAll((elements) =>
      elements
        .map((element) => element as HTMLAnchorElement)
        .filter((lien) => lien.protocol.startsWith('http') && lien.origin !== location.origin)
        .map((lien) => ({ href: lien.href, target: lien.target, rel: lien.rel })),
    )
    externes += liens.length
    for (const lien of liens) {
      expect(lien.target, `${chemin} → ${lien.href}`).toBe('_blank')
      expect(lien.rel.split(' '), `${chemin} → ${lien.href}`).toContain('noopener')
    }
  }

  // Sans aucun lien externe trouvé, le garde ne prouverait rien.
  expect(externes).toBeGreaterThan(0)
})
