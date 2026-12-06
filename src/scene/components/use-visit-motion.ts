/**
 * Les animations d'accueil (D15, P8-21), jouées UNE FOIS par visite, et jamais sous mouvement
 * réduit (`animated` est la décision `motion`, pas le palier) :
 *
 * - **démarrage** (animation 2) : `booting` vaut vrai ~1,2 s, le temps que la feuille de
 *   `scene-mount.module.css` révèle la scène ;
 * - **déchiffrage** (animation 3) : les noms des étiquettes de section se déchiffrent ; le texte
 *   final reste celui que React rend (les étiquettes sont `aria-hidden`) ;
 * - **compteurs** (animation 4) : les éléments `[data-count]` de la page (les chiffres clés de
 *   l'accueil) montent de 0 à leur valeur. Ils sont rendus au serveur avec leur valeur finale :
 *   sans scène, sans JavaScript ou sous mouvement réduit, ils ne bougent pas.
 *
 * Tout vit ici, dans le seul composant client du site, plutôt que dans un îlot par page : le
 * budget de 0,0 Ko de JavaScript des pages documentaires (ADR-0010) reste entier.
 */
import { useEffect, useState } from 'react'

import type { Section } from '@/routing/sections'
import { claimVisitStart, countFrame, scrambleFrame } from '@/scene/state/visit-motion'

const BOOT_MS = 1200
const FRAME_MS = 40
const COUNT_MS = 1100
/** Le déchiffrage de chaque section : décalé, comme la maquette `Main-anime`. */
const SCRAMBLE: Readonly<Record<Section, { delay: number; duration: number }>> = {
  skills: { delay: 800, duration: 500 },
  projects: { delay: 950, duration: 500 },
  experiences: { delay: 1100, duration: 500 },
}
/** Le dernier tic utile : démarrage, compteurs et déchiffrages terminés. */
const END_MS = Math.max(
  BOOT_MS,
  300 + COUNT_MS,
  ...Object.values(SCRAMBLE).map(({ delay, duration }) => delay + duration),
)

export interface VisitMotion {
  readonly booting: boolean
  /** Le texte en cours de déchiffrage, par section ; absent = le texte final. */
  readonly scrambled: Partial<Record<Section, string>>
}

export function useVisitMotion(
  animated: boolean,
  names: Readonly<Record<Section, string>>,
): VisitMotion {
  const [booting, setBooting] = useState(false)
  const [scrambled, setScrambled] = useState<Partial<Record<Section, string>>>({})

  useEffect(() => {
    if (!animated) return
    const start = performance.now()

    const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')].map((element) => ({
      element,
      final: element.textContent ?? '',
    }))
    const locale = document.documentElement.lang || 'fr'

    // Réclamé au premier tic, pas dans le corps de l'effet : le double passage de StrictMode
    // (développement) le rendrait sinon déjà pris, et rien ne jouerait jamais en local.
    let claimed = false
    const timer = window.setInterval(() => {
      if (!claimed) {
        if (!claimVisitStart()) {
          window.clearInterval(timer)
          return
        }
        claimed = true
      }
      const elapsed = performance.now() - start
      const next: Partial<Record<Section, string>> = {}
      for (const [section, { delay, duration }] of Object.entries(SCRAMBLE) as [
        Section,
        { delay: number; duration: number },
      ][]) {
        const progress = (elapsed - delay) / duration
        if (progress < 1) next[section] = scrambleFrame(names[section], progress, Math.random)
      }
      setScrambled(next)
      for (const { element, final } of counters) {
        element.textContent = countFrame(final, (elapsed - 300) / COUNT_MS, locale)
      }
      // Posé au premier tic, pas dans le corps de l'effet (rendu en cascade, `react-hooks`).
      setBooting(elapsed < BOOT_MS)
      if (elapsed >= END_MS) window.clearInterval(timer)
    }, FRAME_MS)

    return () => {
      window.clearInterval(timer)
      // Interrompu (route quittée, démontage) : chaque texte reprend sa forme finale.
      for (const { element, final } of counters) element.textContent = final
      setScrambled({})
      setBooting(false)
    }
    // `names` change avec la locale ; le démarrage, lui, ne rejoue pas (`claimVisitStart`).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animated])

  return { booting, scrambled }
}
