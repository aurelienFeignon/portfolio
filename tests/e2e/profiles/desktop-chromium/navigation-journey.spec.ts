/**
 * Les parcours de navigation complets (P4-12).
 *
 * @covers E2E-01 — Accueil → Projets → un projet → retour → Compétences → Expériences
 * @covers E2E-02 — Deep link sur une fiche : contenu et URL cohérents
 * @covers E2E-03 — Bascule fr ↔ en depuis une page de détail (vers sa section, 2026-12-08)
 *
 * **Ce que ces parcours gardent, et qu'aucun autre ne gardait.** Le banc savait
 * déjà qu'une page se rend, qu'un `href` est juste et qu'un document est bien
 * formé. Il ne savait rien de la **traversée** : que l'on puisse partir de
 * l'accueil et atteindre les trois sections en cliquant, revenir en arrière et
 * retrouver la page qu'on avait quittée, ou changer de langue depuis une fiche
 * vers une page qui existe. Un `href` juste vers une route absente donne exactement les
 * mêmes tests verts.
 *
 * ⚠️ **Le « retour » est le bouton du navigateur, et c'est un constat autant
 * qu'un choix.** Une fiche n'offre aucun retour visible : ni fil d'Ariane rendu,
 * ni lien vers sa liste. Le `BreadcrumbList` de P4-09 est pourtant émis sur les
 * sections **et** sur les fiches — la position exacte pour laquelle la même tâche
 * avait refusé `links.repository`, « une donnée structurée décrit ce que la page
 * montre ». L'incohérence est une dette nommée (`phase-4-log.md` §19.2), pas un
 * défaut que P4-12 corrige : c'est une tâche de parcours, elle constate.
 *
 * Profil `desktop-chromium` seul : la navigation est faite de balises `<a>` et ces
 * assertions portent sur des documents servis. Les rejouer sur quatre profils
 * donnerait quatre fois le même résultat (playwright.config.ts).
 *
 * Aucune entité de `content/` n'est nommée : les fiches visitées sont déduites du
 * sitemap. Les **sections**, elles, sont des constantes de routage.
 */
import { detailPath, translatedPair } from '../../support/sitemap'
import { expect, test } from '../../support/test'

test.describe('parcours de navigation', () => {
  test('mène de l’accueil aux trois sections, en passant par une fiche et un retour', async ({
    page,
  }) => {
    /*
     * Un seul test, et une seule traversée : un parcours est une **séquence**.
     * Le découper en six tests indépendants perdrait précisément ce qu'il prouve
     * — que l'état du navigateur survit d'une étape à la suivante — et le
     * ferait payer six contextes au lieu d'un.
     */
    const nav = page.getByRole('navigation', { name: 'Navigation principale' })
    const main = page.getByRole('main')

    // 1. L'accueil. On part du `SectionGuide`, pas de l'en-tête : c'est le seul
    //    chemin propre à cette page, et P4-03 a justifié de doubler la cible.
    await page.goto('/fr')
    await main.getByRole('link', { name: 'Projets' }).click()
    await expect(page).toHaveURL(/\/fr\/projects$/)
    await expect(nav.getByRole('link', { name: 'Projets' })).toHaveAttribute('aria-current', 'true')

    // 2. La liste mène à la fiche que le sitemap annonce. Le lien est visé par son
    //    `href` — donc sans nommer d'entité, et en prouvant au passage que la
    //    liste contient bien l'adresse que le sitemap publie.
    //    ⚠️ Le chemin est comparé **tel quel**, jamais interpolé dans une
    //    expression régulière : un slug est une valeur du contenu, et
    //    `slugSchema` est la seule chose qui garantisse aujourd'hui qu'il ne
    //    porte pas de métacaractère. Dépendre d'un invariant écrit ailleurs
    //    pour qu'une assertion veuille dire quelque chose est précisément ce
    //    que ce fichier reproche au reste. Relevé en revue.
    const fiche = await detailPath(page.request, 'fr', 'projects')
    await main.locator(`a[href="${fiche}"]`).click()
    await expect(page).toHaveURL(fiche)
    const titreDeLaFiche = await main.getByRole('heading', { level: 1 }).textContent()
    expect(titreDeLaFiche?.trim()).not.toBe('')

    // 3. Le retour. Le bouton du navigateur est le seul retour qui existe, et ce
    //    qu'on vérifie n'est pas l'URL seule : une page restaurée depuis le cache
    //    arrière peut être vide. La liste doit reporter son propre titre et
    //    reproposer le lien qu'on vient de suivre.
    await page.goBack()
    await expect(page).toHaveURL(/\/fr\/projects$/)
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('Projets')
    await expect(main.locator(`a[href="${fiche}"]`)).toBeVisible()

    // 4. Puis les deux autres sections, par l'en-tête cette fois — le chemin
    //    qu'un visiteur emprunte depuis n'importe quelle page.
    for (const [nom, url] of [
      ['Compétences', /\/fr\/skills$/],
      ['Expériences', /\/fr\/experiences$/],
    ] as const) {
      await nav.getByRole('link', { name: nom }).click()
      await expect(page).toHaveURL(url)
      await expect(main.getByRole('heading', { level: 1 })).toHaveText(nom)
      await expect(nav.getByRole('link', { name: nom })).toHaveAttribute('aria-current', 'true')
    }
  })

  test('une fiche atteinte directement rend son contenu, sans redirection', async ({
    page,
    request,
  }) => {
    /*
     * ⚠️ **Ce que ce parcours ajoute à `projects.spec.ts`, qui visite la même
     * page.** Celui-là vérifie ce que la fiche rend ; celui-ci vérifie ce que
     * l'**arrivée** vaut : qu'un lien partagé ou un résultat de recherche tombe
     * sur la page elle-même, en 200, à l'adresse demandée. Une redirection vers
     * la section rendrait un document parfaitement valide et perdrait l'entité,
     * sans qu'aucune assertion de structure ne bouge.
     *
     * La part « état de scène cohérent » du scénario est tenue par
     * `profiles/scene-mounted/scene-state.spec.ts` (P6-10), sur l'état que la
     * caméra a reçu.
     */
    const fiche = await detailPath(request, 'fr', 'experiences')

    const response = await page.goto(fiche)

    expect(response?.status()).toBe(200)
    expect(
      response?.request().redirectedFrom(),
      'la fiche a été atteinte par une redirection',
    ).toBeNull()
    await expect(page).toHaveURL(fiche)
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).not.toBeEmpty()
  })

  test('la bascule de langue depuis une fiche mène à sa section, dans les deux sens', async ({
    page,
  }) => {
    /*
     * ⭐ Le seul lien de langue du site est celui de l'en-tête (2026-12-08) : le sélecteur du
     * bas des pages, qui gardait l'entité (P3-09), a été retiré comme doublon — choix de
     * l'utilisateur, fait en sachant que depuis une fiche le lien mène à la SECTION dans l'autre
     * langue (`site-header.tsx`, D15). Ce parcours garde ce contrat : une cible qui existe, dans
     * la bonne langue, et le retour aussi — une table fausse dans un seul sens donnerait un
     * aller juste et un retour ailleurs.
     */
    const { fr, en } = await translatedPair(page.request)
    const section = (chemin: string) => chemin.split('/').slice(0, 3).join('/')
    const enTete = page.getByRole('banner')

    await page.goto(fr)
    await enTete.getByRole('link', { name: 'EN English' }).click()

    await expect(page).toHaveURL(section(en))
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).not.toBeEmpty()

    await page.goto(en)
    await enTete.getByRole('link', { name: 'FR Français' }).click()

    await expect(page).toHaveURL(section(fr))
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  })
})
