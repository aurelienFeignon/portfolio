'use client'

/**
 * Le montage de la scène — ADR-0003, points 2 et 3.
 *
 * Trois propriétés, et chacune est une exigence écrite ailleurs :
 *
 * 1. **Import dynamique, `ssr: false`.** Three.js ne doit pas entrer dans le
 *    chunk initial ; le serveur n'a rien à rendre d'un canvas.
 * 2. **Après `idle`.** Le canvas n'entre jamais dans le chemin critique du LCP :
 *    il attend que le navigateur n'ait plus rien d'utile à faire.
 * 3. **`aria-hidden`, non focusable, aucun texte.** Rien n'y est écrit qui
 *    n'existe pas dans le DOM.
 *
 * ⭐ `data-scene-root` n'est pas décoratif : le banc E2E doit pouvoir désigner
 * CETTE couche et aucune autre. Un sélecteur `[aria-hidden="true"]` en attrape
 * d'autres dans la page — mesuré, il a fait passer au vert un contrôle qui ne
 * regardait pas la scène. `data-scene-labels` désigne de même la couche des
 * étiquettes, que le banc de non-duplication exclut nommément (E2E-16).
 *
 * ⛔ Et une quatrième propriété, qui ne se voit qu'à l'usage : au palier `none`, **rien
 * n'est importé du tout**. Ni canvas, ni contexte, ni octet de three. C'est la
 * décision de `shouldMountScene`, prise dans `capability/` pour être éprouvée
 * par assertion — ce fichier-ci est hors couverture, tenu par le banc E2E.
 */
import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { resetFocusToDocumentStart } from '@/routing/focus-reset'
import { displayedLocale, homePath, localeFromPathname, parsePagePath } from '@/routing/paths'
import { SECTIONS, type Section } from '@/routing/sections'

import { MEDIA_QUERIES, readCapability } from '@/scene/capability/adapter'
import {
  SCENE_WAITING,
  type SceneFailure,
  type SceneMountState,
  sceneFailed,
  sceneReady,
} from '@/scene/capability/mount-state'
import { resolveCapability, shouldMountScene } from '@/scene/capability/resolve'
import { tierMark } from '@/scene/capability/tier-mark'
import {
  type BoardLabelKind,
  type BoardLabels,
  boardLabelId,
  targetLabelId,
} from '@/scene/state/board-render/labels'
import { type BoardTarget, hrefOf, sectionOf } from '@/scene/state/board-render/targets'
import type { Rect } from '@/scene/state/camera-motion'
import { shouldShowDiagnostics } from '@/scene/state/debug-flag'
import { resolveSceneState } from '@/scene/state/scene-state'
import type { SceneReadings } from '@/scene/state/diagnostics'

import type { LabelElements } from './board/label-projector'
import { SceneBoundary } from './scene-boundary'
import { useVisitMotion } from './use-visit-motion'
import styles from './scene-mount.module.css'
import visit from './visit-motion.module.css'

const SceneCanvas = dynamic(() => import('./scene-canvas'), { ssr: false })

/*
 * ⭐ Le panneau de diagnostic est chargé **à la demande** (P5-08). Sans
 * `?debug=scene`, cet import n'est jamais résolu : un visiteur ordinaire ne paie
 * pas un octet pour un outil qui ne s'adresse qu'à l'auteur du site. La sonde,
 * elle, est chargée par `SceneCanvas` : elle se rend dans le `<Canvas>`, où
 * `next/dynamic` ne fonctionne plus.
 */
const DiagnosticsPanel = dynamic(
  () => import('./scene-diagnostics').then((module) => module.DiagnosticsPanel),
  { ssr: false },
)

/**
 * `requestIdleCallback` n'existe pas sur Safari avant la version 18.2. Le repli
 * n'est pas cosmétique : sans lui, la scène ne se monterait **jamais** sur ces
 * navigateurs, et rien ne le dirait — la page resterait simplement documentaire.
 *
 * ⛔ **Le repli attend aussi longtemps que l'échéance de `requestIdleCallback`,
 * et pas moins.** Une première écriture le posait à 200 ms : dix fois plus tôt,
 * sans le moindre signal d'inactivité, et précisément sur les navigateurs et les
 * appareils les plus lents — c'est-à-dire ceux dont la fenêtre de LCP est la plus
 * longue. Un repli plus pressé que ce qu'il remplace n'est pas un repli.
 */
const ECHEANCE_MS = 2_000

function auRepos(callback: () => void): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(callback, { timeout: ECHEANCE_MS })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(callback, ECHEANCE_MS)
  return () => window.clearTimeout(id)
}

/**
 * La largeur d'ordinateur (D16), suivie et non lue une fois : une fenêtre qui passe sous 60rem
 * n'a pas de carte. `null` au rendu serveur et à l'hydratation. Une seule `MediaQueryList`.
 */
let requeteLargeur: MediaQueryList | undefined
const largeur = (): MediaQueryList =>
  (requeteLargeur ??= window.matchMedia(MEDIA_QUERIES.miseEnPageOrdinateur))
function abonnerLargeur(rappel: () => void): () => void {
  largeur().addEventListener('change', rappel)
  return () => largeur().removeEventListener('change', rappel)
}
const largeurOrdinateur = (): boolean => largeur().matches
const largeurInconnue = (): null => null

/**
 * La zone de l'écran que le panneau de lecture laisse à la scène — lue dans le
 * DOM, jamais recopiée de la feuille de style : un panneau élargi en CSS déplace
 * le cadrage sans qu'aucun nombre soit à tenir à jour ici.
 *
 * - **cadre de scène** affiché (accueil sur ordinateur, D15, P8-25) : l'intérieur du cadre ;
 * - panneau **fixe** (ordinateur) : tout ce qui est à sa droite, sous l'en-tête.
 *
 * Panneau dans le flux (mobile) : `null` — sous 60rem, la scène est cachée (D16).
 */
const hauteurEntete = (): number =>
  document.querySelector('header')?.getBoundingClientRect().height ?? 0

function zoneLibre(): Rect | null {
  const panneau = document.querySelector<HTMLElement>('[data-reading-panel]')
  if (panneau === null) return null
  if (getComputedStyle(panneau).position !== 'fixed') return null
  const entete = hauteurEntete()
  const { right } = panneau.getBoundingClientRect()
  return {
    x: right,
    y: entete,
    width: window.innerWidth - right,
    height: window.innerHeight - entete,
  }
}

/**
 * Le cadre de scène affiché (D15, P8-25) : l'accueil et, sur ordinateur, la fiche d'une
 * expérience montrent la carte DANS un cadre (`SceneFrame`). Absent ou masqué : `null`.
 */
function cadreDeScene(): Rect | null {
  const cadre = document.querySelector<HTMLElement>('[data-scene-frame]')
  if (cadre === null || getComputedStyle(cadre).display === 'none') return null
  const { x, y, width, height } = cadre.getBoundingClientRect()
  return { x, y, width, height }
}

/**
 * La découpe de la couche de scène et des étiquettes au cadre : `clip-path` découpe aussi le
 * pointeur — hors du cadre, ni survol ni clic. Calculée ici, depuis le cadre MESURÉ, et non en
 * CSS : sur une fiche, le cadre suit une colonne collante, qu'aucune variable ne décrit.
 */
function decoupe(cadre: Rect): string {
  // La couche est en `inset: 0` fixe : bornée par la fenêtre SANS ses barres de défilement,
  // que `innerWidth` compterait (≈ 15 px de trop à droite avec une barre classique).
  const { clientWidth, clientHeight } = document.documentElement
  const droite = clientWidth - cadre.x - cadre.width
  const bas = clientHeight - cadre.y - cadre.height
  return `inset(${cadre.y}px ${droite}px ${bas}px ${cadre.x}px round var(--radius-lg))`
}

const memeZone = (a: Rect | null, b: Rect | null): boolean =>
  a === b ||
  (a !== null &&
    b !== null &&
    a.x === b.x &&
    a.y === b.y &&
    a.width === b.width &&
    a.height === b.height)

/**
 * Où les étiquettes peuvent se poser : la zone libre, ou sans panneau l'écran
 * **sous l'en-tête** — qui passe au-dessus d'elles et les couperait.
 * ⛔ Pas la même règle que le cadrage, qui centre la scène sur l'écran entier.
 */
function zoneEtiquettes(libre: Rect | null): Rect {
  if (libre !== null && libre.width > 0 && libre.height > 0) return libre
  const entete = hauteurEntete()
  return { x: 0, y: entete, width: window.innerWidth, height: window.innerHeight - entete }
}

/**
 * Un clic sur un lien du site, à transformer en navigation **client** quand la
 * scène est montée — c'est ce qui donne aux liens du DOM (en-tête, panneau,
 * clavier) la même transition de caméra qu'un clic dans la scène.
 *
 * ⛔ Seuls les clics ordinaires sur une page **servie** du même site : un clic
 * du milieu, avec modificateur, vers une autre origine ou un fichier, garde son
 * comportement natif. Et sans scène, rien n'est intercepté — le balisage reste
 * un `<a>` qui marche sans JavaScript (`site-nav.tsx`).
 */
function lienInterne(event: MouseEvent): string | null {
  if (event.defaultPrevented || event.button !== 0) return null
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  const lien = (event.target as Element | null)?.closest?.('a[href]')
  if (!(lien instanceof HTMLAnchorElement) || lien.target || lien.hasAttribute('download'))
    return null
  const url = new URL(lien.href)
  if (url.origin !== window.location.origin || url.hash !== '') return null
  return parsePagePath(url.pathname) === null ? null : url.pathname
}

/**
 * L'identifiant d'une étiquette, lu sur son élément : `data-board-label`, ou la section de
 * `data-section` pour les trois étiquettes de section.
 */
function idDeLEtiquette(element: HTMLElement): string {
  return element.dataset['boardLabel'] ?? boardLabelId('section', element.dataset['section'] ?? '')
}

/** Les noms permanents d'une vue de section : `[genre, slug → nom]`, dans l'ordre du DOM. */
const PERMANENTES = (
  labels: BoardLabels,
): readonly (readonly [BoardLabelKind, Readonly<Record<string, string>>])[] => [
  ['family', labels.families],
  ['experience', labels.experiences],
  ['project', labels.projects],
]

export function SceneMount({ labels }: { readonly labels: BoardLabels }) {
  const [etat, setEtat] = useState<SceneMountState>(SCENE_WAITING)
  const [diagnostics, setDiagnostics] = useState(false)
  const [releves, setReleves] = useState<SceneReadings | null>(null)
  // Le survol est rattaché au chemin où il a eu lieu : il ne survit pas à une navigation.
  // ⭐ Review Focus 4 : une cible restée allumée ne survit pas à un changement de route.
  const [survolAt, setSurvolAt] = useState<{ cible: BoardTarget; chemin: string } | null>(null)
  // La zone libre et celle des étiquettes, qui en découle : mesurées ensemble, posées ensemble.
  const [zones, setZones] = useState<{
    readonly libre: Rect | null
    readonly etiquettes: Rect
    /** Le cadre de scène et sa découpe, quand la page en affiche un (P8-25). */
    readonly cadre: { readonly rect: Rect; readonly decoupe: string } | null
  } | null>(null)
  // Les étiquettes, par identifiant, que la scène place à chaque image (`LabelProjector`).
  const ancres = useRef<LabelElements>(new Map())
  // ⭐ Une seule fonction, stable : l'élément dit lui-même son identifiant (`idDeLEtiquette`).
  const enregistrer = useCallback((element: HTMLElement | null) => {
    if (element === null) return undefined
    const id = idDeLEtiquette(element)
    ancres.current.set(id, element)
    return () => {
      if (ancres.current.get(id) === element) ancres.current.delete(id)
    }
  }, [])

  /*
   * ⭐ **La route est la seule source de vérité** (ADR-0002) : l'état de scène
   * est DÉRIVÉ du chemin à chaque rendu, jamais détenu. Un clic dans la scène
   * ne change pas la caméra — il change l'URL, et la caméra suit.
   */
  const chemin = usePathname()
  const routeur = useRouter()
  const scene = resolveSceneState(chemin)
  // `null` hors d'un chemin localisé : Échap n'a alors nulle part où ramener.
  const locale = localeFromPathname(chemin)
  // La locale de l'URL, avec le repli de la locale par défaut, que ce layout localisé n'atteint
  // jamais en pratique : celle des `href` de la carte et du plan qu'elle charge.
  const localeAffichee = displayedLocale(chemin)
  const ordinateur = useSyncExternalStore(abonnerLargeur, largeurOrdinateur, largeurInconnue)
  const monte = etat.phase === 'mounted'
  // Les animations d'accueil (P8-21) : seulement si la personne accepte le mouvement (`motion`).
  const anime = etat.phase === 'mounted' && etat.capability.motion === 'animated'
  const { booting, scrambled } = useVisitMotion(anime, {
    experiences: labels.sections.experiences.name,
    projects: labels.sections.projects.name,
    skills: labels.sections.skills.name,
  })
  /*
   * Le halo qui suit la souris (animation 5) : un calque DOM au-dessus du canevas, sans coût GPU.
   * Sa position est écrite dans deux variables CSS, à l'image près (`requestAnimationFrame`),
   * sans rendu React. Aucun halo sous mouvement réduit, ni au doigt.
   */
  const halo = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const calque = halo.current
    if (!anime || calque === null) return
    let image = 0
    const suivre = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      cancelAnimationFrame(image)
      image = requestAnimationFrame(() => {
        calque.style.setProperty('--halo-x', `${event.clientX}px`)
        calque.style.setProperty('--halo-y', `${event.clientY}px`)
        calque.dataset['on'] = 'true'
      })
    }
    const quitter = () => {
      cancelAnimationFrame(image)
      delete calque.dataset['on']
    }
    window.addEventListener('pointermove', suivre)
    document.documentElement.addEventListener('pointerleave', quitter)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('pointermove', suivre)
      document.documentElement.removeEventListener('pointerleave', quitter)
    }
  }, [anime])
  /*
   * ⛔⛔ Le survol est EFFACÉ au premier rendu d'un autre chemin, pas seulement masqué. Masqué,
   * il revenait avec la page : processeur cliqué → fiche → retour arrière, et le processeur
   * était rallumé, la carte atténuée, le curseur en lien — et au toucher, l'état « premier
   * appui fait » revenait aussi, si bien que l'appui suivant naviguait d'emblée. L'état du
   * toucher n'est autre que cette cible (`tap` la compare au survol) : l'effacer suffit.
   * ⭐ Ajustement pendant le rendu, comme React le recommande pour un état qui suit une prop :
   * aucune image ne montre l'ancien survol sur la nouvelle route.
   */
  if (survolAt !== null && survolAt.chemin !== chemin) setSurvolAt(null)
  const survol = survolAt !== null && survolAt.chemin === chemin ? survolAt.cible : null
  const survoler = useCallback(
    (cible: BoardTarget | null) => setSurvolAt(cible === null ? null : { cible, chemin }),
    [chemin],
  )
  /*
   * Survol croisé (D15, P8-20) : une carte de section ou un lien du menu survolé, ou focalisé
   * au clavier, allume sa zone. Les éléments ne portent qu'un attribut `data-scene-section` :
   * ils restent rendus au serveur, sans JavaScript à eux (ADR-0010). L'écoute est déléguée au
   * document, une fois, ici — le seul composant client qui en a l'usage.
   */
  // Le pointeur et le focus sont suivis À PART : sortir le focus d'un lien n'éteint pas la zone
  // que la souris survole encore, et inversement.
  const [sectionPointee, setSectionPointee] = useState<Section | null>(null)
  const [sectionFocalisee, setSectionFocalisee] = useState<Section | null>(null)
  useEffect(() => {
    const sectionDe = (target: EventTarget | null): Section | null => {
      const valeur =
        target instanceof Element
          ? target.closest('[data-scene-section]')?.getAttribute('data-scene-section')
          : null
      return SECTIONS.find((section) => section === valeur) ?? null
    }
    const pointer = (event: Event) => setSectionPointee(sectionDe(event.target))
    // Le pointeur qui QUITTE la fenêtre ne déclenche aucun `pointerover` : il faut l'effacer.
    const sortie = () => setSectionPointee(null)
    const focus = (event: Event) => setSectionFocalisee(sectionDe(event.target))
    const flou = () => setSectionFocalisee(null)
    const racine = document.documentElement
    document.addEventListener('pointerover', pointer)
    racine.addEventListener('pointerleave', sortie)
    document.addEventListener('focusin', focus)
    document.addEventListener('focusout', flou)
    return () => {
      document.removeEventListener('pointerover', pointer)
      racine.removeEventListener('pointerleave', sortie)
      document.removeEventListener('focusin', focus)
      document.removeEventListener('focusout', flou)
    }
  }, [])
  const sectionDuDom = sectionPointee ?? sectionFocalisee
  // La section qu'avive la cible survolée de la carte : sa carte de navigation s'allume aussi.
  const sectionDeLaCarte = survol === null ? null : sectionOf(survol)
  // La section allumée dans la scène : celle de la carte d'abord, sinon celle du DOM.
  const sectionSurvolee = sectionDeLaCarte ?? sectionDuDom
  // Une puce survolée se nomme : son étiquette n'existe que le temps du survol.
  const competenceSurvolee =
    survol?.kind === 'chip' && labels.skills[survol.slug] !== undefined ? survol.slug : null
  // Le pointeur de lien seulement sur ce qui mène quelque part (une année n'allume que).
  const cliquable = survol !== null && hrefOf(survol, localeAffichee) !== null
  /*
   * Une fiche se lit sans scène : elle reste montée, cachée, et ne calcule rien — SAUF si elle
   * affiche un cadre de scène (fiche d'expérience sur ordinateur, P8-25) : la carte y est, cadrée
   * sur la section, l'expérience de la fiche allumée.
   */
  /*
   * ⭐ D16 : sous 60rem, la scène montée est CACHÉE comme sur une fiche — elle ne calcule plus
   * rien — et non démontée. ⛔ Démonter le canevas rend son contexte WebGL, ce que l'écouteur de
   * perte de contexte lit comme une panne : la scène tombait en `none` pour la session et ne
   * revenait jamais à la largeur d'ordinateur (trouvé par `scene-width.spec.ts`).
   */
  const visible = ordinateur === true && (scene.detail === null || (zones?.cadre ?? null) !== null)
  const cibleDeLaPage: BoardTarget | null =
    scene.detail === null
      ? null
      : scene.focus === 'experiences'
        ? { kind: 'segment', experience: scene.detail }
        : scene.focus === 'projects'
          ? { kind: 'processor', slug: scene.detail }
          : null
  // Ce que la carte allume : le survol d'abord, sinon ce que la fiche présente.
  const allumee = survol ?? cibleDeLaPage
  // L'étiquette qui nomme la cible allumée : elle s'allume, et passe devant (`labelsForView`).
  const etiquetteSurvolee = allumee === null ? null : targetLabelId(allumee)

  /*
   * Une navigation client, pour un clic dans la carte comme pour un lien du DOM intercepté.
   * ⛔ Vers la page affichée (une puce depuis les compétences, un lien vers soi), le chemin ne
   * change pas et l'effet de remise du focus ne voit rien — là où, sans scène, le même clic
   * recharge la page : rien ne repartirait du début. On le fait donc ici.
   */
  const naviguer = useCallback(
    (href: string) => {
      if (href === window.location.pathname) resetFocusToDocumentStart(document)
      routeur.push(href)
    },
    [routeur],
  )

  /*
   * ⭐ La bascule est **une seule fonction pour les trois causes**, parce que le
   * palier d'arrivée est le même (ADR-0003 point 5). Ce qui diffère est
   * l'endroit où la défaillance se voit : la frontière d'erreur pour ce qui
   * jette au rendu, un écouteur du DOM pour la perte de contexte.
   */
  const abandonner = useCallback((cause: SceneFailure) => {
    setEtat((precedent) => sceneFailed(precedent, cause))
  }, [])

  const surPerteDeContexte = useCallback(() => {
    abandonner('context-lost')
  }, [abandonner])

  /*
   * ⭐ D16 : décidé au premier rendu client ; redécidé une seule fois, à l'élargissement, si la
   * décision n'a tenu qu'à la largeur (tablette chargée en portrait). Jamais sinon : un appareil
   * sans WebGL ne refait ni la sonde ni l'annonce de son palier à chaque redimensionnement.
   */
  const decision = useRef<'a-prendre' | 'etroite' | 'prise'>('a-prendre')
  useEffect(() => {
    if (ordinateur === null || decision.current === 'prise') return
    if (decision.current === 'etroite' && !ordinateur) return
    return (
      /*
       * ⛔⛔ **La LECTURE elle-même attend, pas seulement le montage.** Une
       * première écriture appelait `readCapability` tout de suite et ne différait
       * que le `setState` — or cette lecture **crée un vrai contexte WebGL** et le
       * relâche, ce qui coûte des dizaines de millisecondes d'initialisation
       * pilote sur un appareil modeste, en pleine hydratation. Elle le faisait
       * même pour qui a demandé `save-data` et ne verra jamais la scène : les deux
       * promesses de cette tâche — « jamais dans le chemin critique » et « le
       * palier `none` ne paie rien » — n'étaient donc vraies qu'à moitié.
       */
      auRepos(() => {
        const entree = readCapability(window)
        decision.current = entree.layout === 'mobile' ? 'etroite' : 'prise'
        const lu = resolveCapability(entree)
        // ⭐ Posé à TOUS les paliers, `none` compris : c'est ce qui permet à une
        // mesure de dire quelle scène elle a vue (`tier-mark.ts`).
        performance.mark(tierMark(lu.tier))
        if (shouldMountScene(lu)) setEtat((precedent) => sceneReady(precedent, lu))
        /*
         * ⭐ L'URL est lue ici, à la main, et non par `useSearchParams` : ce hook
         * force une frontière de suspense au prérendu, et **toutes** les pages de
         * ce site sont statiques — un gate le vérifie. Un panneau de debug n'a
         * pas à peser sur le mode de rendu du site entier.
         */
        setDiagnostics(shouldShowDiagnostics(window.location.search))
      })
    )
  }, [ordinateur])

  /*
   * La zone libre se remesure à chaque route et à chaque redimensionnement — et au défilement,
   * pour le cadre d'une fiche, qui suit sa colonne collante (P8-25). Rien n'est posé tant que
   * rien n'a bougé : défiler une page sans cadre ne rend rien.
   */
  useEffect(() => {
    // Rien à mesurer pour une scène cachée sous 60rem (D16) ; remesurée à l'élargissement.
    if (!monte || ordinateur !== true) return
    let derniere: { libre: Rect | null; cadre: Rect | null } | null = null
    const mesurer = () => {
      const cadre = cadreDeScene()
      const libre = cadre ?? zoneLibre()
      if (derniere && memeZone(derniere.libre, libre) && memeZone(derniere.cadre, cadre)) return
      derniere = { libre, cadre }
      setZones({
        libre,
        etiquettes: zoneEtiquettes(libre),
        cadre: cadre === null ? null : { rect: cadre, decoupe: decoupe(cadre) },
      })
    }
    let image = requestAnimationFrame(mesurer)
    const auProchainRendu = () => {
      cancelAnimationFrame(image)
      image = requestAnimationFrame(mesurer)
    }
    window.addEventListener('resize', auProchainRendu)
    window.addEventListener('scroll', auProchainRendu, { passive: true })
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('resize', auProchainRendu)
      window.removeEventListener('scroll', auProchainRendu)
    }
  }, [monte, ordinateur, chemin])

  /*
   * Chaque changement de chemin est une navigation client — un chargement ne
   * rend pas ce composant une seconde fois —, et elle repart du début comme un
   * chargement (P7-05, `focus-reset.ts`). Pas de garde sur `monte` : un retour
   * arrière reste une navigation client même après la chute de la scène.
   */
  const cheminPrecedent = useRef(chemin)
  useEffect(() => {
    if (cheminPrecedent.current === chemin) return
    cheminPrecedent.current = chemin
    resetFocusToDocumentStart(document)
  }, [chemin])

  // Les liens du DOM empruntent la même transition qu'un clic dans la scène.
  useEffect(() => {
    if (!monte) return
    const intercepter = (event: MouseEvent) => {
      const cible = lienInterne(event)
      if (cible === null) return
      event.preventDefault()
      naviguer(cible)
    }
    document.addEventListener('click', intercepter)
    return () => document.removeEventListener('click', intercepter)
  }, [monte, naviguer])

  // Échap ramène à la vue d'ensemble — une navigation comme une autre.
  useEffect(() => {
    if (!monte || locale === null || scene.focus === 'overview') return
    const echap = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      const actif = document.activeElement
      if (actif instanceof HTMLInputElement || actif instanceof HTMLTextAreaElement) return
      routeur.push(homePath(locale))
    }
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [monte, locale, scene.focus, routeur])

  /*
   * ⛔ Une scène abandonnée disparaît **entièrement**, enveloppe comprise : c'est
   * ce que veut dire « basculer en `none` ». Laisser la couche vide en place
   * donnerait un palier `none` qui ne ressemble pas à celui d'un visiteur sans
   * WebGL — et le banc qui prouve l'absence désigne précisément cette enveloppe.
   */
  if (etat.phase !== 'mounted') return null

  return (
    <>
      <div
        aria-hidden="true"
        data-scene-root
        data-scene-visible={visible}
        /*
         * ⭐ L'état de scène, lisible du DOM (P6-07) : la valeur que la caméra
         * reçoit, tirée de la même `resolveSceneState`. Le banc E2E assère dessus
         * au lieu de pixels (`testing-strategy.md` §4).
         */
        data-scene-focus={scene.focus}
        /*
         * La cible survolée de la carte (P8-15f) : son genre seulement — `processor`, `chip`,
         * `year`, `segment` —, jamais son nom (aucun texte de contenu dans la racine). Le banc
         * E2E y trouve un processeur sans connaître sa position à l'écran.
         */
        data-scene-hover={survol?.kind}
        /*
         * L'autre sens du survol croisé (P8-20) : la section de la cible survolée DANS LA CARTE,
         * que les cartes de navigation lisent en CSS (`section-guide.module.css`, `:has()`).
         * Un nom de section, jamais un texte de contenu.
         */
        data-scene-hover-section={sectionDeLaCarte ?? undefined}
        className={[
          styles.decor,
          visible ? '' : styles.cachee,
          cliquable ? styles.pointe : '',
          booting ? visit.demarrage : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={zones?.cadre ? { clipPath: zones.cadre.decoupe } : undefined}
      >
        <SceneBoundary onFailure={abandonner}>
          <SceneCanvas
            capability={etat.capability}
            locale={localeAffichee}
            state={scene}
            free={zones?.libre ?? null}
            visible={visible}
            hovered={allumee}
            hoveredSection={sectionSurvolee}
            labelElements={ancres}
            labelZone={zones?.etiquettes ?? null}
            onHover={survoler}
            onSelect={naviguer}
            onContextLost={surPerteDeContexte}
            {...(diagnostics ? { onReadings: setReleves } : {})}
          />
        </SceneBoundary>
        {anime && <div ref={halo} className={visit.halo} aria-hidden="true" />}
      </div>
      {/*
       * ⭐ Les étiquettes de la carte, HORS de `data-scene-root` : la racine de scène ne contient
       * aucun texte (ADR-0003, banc E2E). Elles doublent des noms que le panneau et la navigation
       * portent déjà — d'où `aria-hidden`. Toutes sont rendues, invisibles : la scène décide
       * lesquelles montrer selon la vue (`labelsForView`) et les collisions (`placeLabels`), et
       * écrit leur position ; jusqu'à la première image, `data-visible` est absent.
       * ⛔ Cachées sur une fiche, jamais démontées : remontées au retour, elles repartaient sans
       * position et attendaient une image que `demand` ne rend pas forcément.
       * ⭐ Les trois sections gardent `[data-section]` (E2E-16, E2E-18) ; les autres portent
       * `data-board-label`.
       */}
      <div
        aria-hidden="true"
        data-scene-labels
        className={[styles.etiquettes, visible ? '' : styles.cachee].filter(Boolean).join(' ')}
        style={zones?.cadre ? { clipPath: zones.cadre.decoupe } : undefined}
      >
        {SECTIONS.map((section) => {
          /*
           * ⭐ La vue d'une section nomme ce qu'elle cadre, et non plus les sections : leurs étiquettes
           * s'éclipsent. Éclipsée, une étiquette ne s'allume pas non plus au survol.
           */
          const eclipsee = scene.focus !== 'overview'
          return (
            <p
              key={section}
              ref={enregistrer}
              data-section={section}
              data-active={!eclipsee && sectionSurvolee === section}
              data-eclipsed={eclipsee}
              className={styles.etiquette}
            >
              <span
                className={
                  scrambled[section] === undefined ? styles.nom : `${styles.nom} ${visit.brouille}`
                }
                data-scramble={scrambled[section]}
              >
                {labels.sections[section].name}
              </span>
              <span className={styles.accroche}>{labels.sections[section].tagline}</span>
            </p>
          )
        })}
        {PERMANENTES(labels).flatMap(([genre, noms]) =>
          Object.entries(noms).map(([cle, nom]) => {
            const id = boardLabelId(genre, cle)
            return (
              <p
                key={id}
                ref={enregistrer}
                data-board-label={id}
                data-active={etiquetteSurvolee === id}
                className={`${styles.etiquette} ${styles.repere}`}
              >
                <span className={styles.nom}>{nom}</span>
              </p>
            )
          }),
        )}
        {competenceSurvolee === null ? null : (
          <p
            key={boardLabelId('skill', competenceSurvolee)}
            ref={enregistrer}
            data-board-label={boardLabelId('skill', competenceSurvolee)}
            data-active
            className={`${styles.etiquette} ${styles.repere}`}
          >
            <span className={styles.nom}>{labels.skills[competenceSurvolee]}</span>
          </p>
        )}
      </div>
      {/*
       * ⛔ Le panneau est HORS de `data-scene-root`, et ce n'est pas un détail de
       * mise en page : un parcours E2E exige que cette racine ne contienne pas un
       * caractère de texte (ADR-0003, « rien n'y est écrit qui n'existe pas dans
       * le DOM »). L'y placer ferait rougir le banc, à juste titre.
       */}
      {diagnostics ? <DiagnosticsPanel readings={releves} /> : null}
    </>
  )
}
