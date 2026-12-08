/**
 * Les repères de la scène montée, partagés par les parcours qui l'exigent.
 *
 * ⭐ Un seul endroit pour le sélecteur de la racine, le témoin de navigation
 * client et le délai de première image : le dernier a été réglé par la mesure
 * (WebKit, charge d'hôte élevée), et une seconde copie aurait dérivé.
 */
import type { Page } from '@playwright/test'

import { expect } from './test'

export const RACINE = '[data-scene-root]'
export const CANVAS = `${RACINE} canvas`

/** Le panneau de lecture (`reading-panel.tsx`). */
export const PANNEAU = '[data-reading-panel]'

/** Le cadre de la scène, que `SceneMount` mesure pour y cadrer et découper la carte (P8-27). */
export const CADRE = '[data-scene-frame]'

/** Les étiquettes de la carte : hors de la racine, `aria-hidden` (`scene-mount.tsx`). */
export const ETIQUETTES = '[data-scene-labels]'

/** Le canvas marqué par `monterLaScene` : il doit survivre aux navigations. */
export const TEMOIN = `${CANVAS}[data-temoin="meme-canvas"]`

/**
 * La première image, compilation des shaders comprise : sous WebKit et une
 * charge d'hôte élevée, elle a dépassé les 5 s par défaut (mesuré le 2026-10-27).
 */
export const PREMIERE_IMAGE_MS = 20_000

/**
 * Charge la page, attend le canvas, et le marque. ⛔ Le marqueur prouve qu'une
 * navigation suivante est CLIENT : un rechargement remettrait l'état et le focus
 * par construction, et ferait passer pour juste ce qui n'a rien prouvé.
 */
export async function monterLaScene(page: Page, chemin: string) {
  await page.goto(chemin)
  const canvas = page.locator(CANVAS)
  await expect(canvas).toBeAttached({ timeout: 10_000 })
  await canvas.evaluate((element) => element.setAttribute('data-temoin', 'meme-canvas'))
}

/**
 * Les paliers que la page a annoncés (`src/scene/capability/tier-mark.ts`), posés
 * à TOUS les paliers, `none` compris.
 * ⚠️ Le préfixe est cité, non importé : un nom qui changerait côté source doit
 * faire rougir ce banc, pas le suivre en silence.
 */
export function paliersAnnonces(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    performance
      .getEntriesByType('mark')
      .map((repere) => repere.name)
      .filter((nom) => nom.startsWith('scene:tier:')),
  )
}

/**
 * La scène montée et au repos : son état posé, et — scène visible — la caméra
 * immobile. ⛔ Sur une fiche, la boucle est arrêtée : le rig n'écrit rien sur le
 * canvas, et attendre `data-camera-transition` y échouerait toujours.
 */
export async function sceneAuRepos(page: Page) {
  const racine = page.locator(RACINE)
  await expect(racine).toHaveAttribute('data-scene-focus', /.+/, { timeout: PREMIERE_IMAGE_MS })
  if ((await racine.getAttribute('data-scene-visible')) === 'true') {
    await expect(page.locator(CANVAS)).toHaveAttribute('data-camera-transition', 'false', {
      timeout: PREMIERE_IMAGE_MS,
    })
  }
}

export function navigationPrincipale(page: Page) {
  return page.getByRole('navigation', { name: 'Navigation principale' })
}

/**
 * Écoute chaque valeur que `data-camera-transition` QUITTE : un `true` aussitôt
 * remplacé ne se perd pas, là où une lecture ponctuelle le manquerait.
 */
export async function ecouterLesTransitions(page: Page) {
  await page.locator(CANVAS).evaluate((element) => {
    const quittees: Array<string | null> = []
    Object.assign(window, { __transitions: quittees })
    new MutationObserver((changements) => {
      for (const changement of changements) quittees.push(changement.oldValue)
    }).observe(element, {
      attributes: true,
      attributeFilter: ['data-camera-transition'],
      attributeOldValue: true,
    })
  })
}

/** Les valeurs quittées depuis `ecouterLesTransitions`. */
export function transitionsQuittees(page: Page) {
  return page.evaluate(
    () => (window as unknown as { __transitions: Array<string | null> }).__transitions,
  )
}

/**
 * Le palier `none` « ne paie rien » (ADR-0003) : écoute les requêtes de la page, puis vérifie
 * qu'aucun chunk JavaScript demandé ne porte three. Partagé par les deux profils où la scène est
 * absente par décision — sans WebGL (`no-webgl`) et sur téléphone (`mobile-safari`, D16).
 *
 * ⭐ Exige qu'au moins un chunk ait été vu : sans cela, une écoute mal branchée rendrait le
 * contrôle vert sur une liste vide.
 */
export function ecouterLesChunks(page: Page): () => Promise<void> {
  const requetes: string[] = []
  page.on('request', (requete) => requetes.push(requete.url()))
  return async () => {
    const chunksJs = requetes.filter((url) => url.includes('/_next/static/chunks/'))
    expect(chunksJs.length).toBeGreaterThan(0)
    for (const url of chunksJs) {
      const reponse = await page.request.get(url)
      expect(await reponse.text(), url).not.toContain('WebGLRenderer')
    }
  }
}
