/**
 * Le panneau de lecture — le seul contenant du contenu, sur sa propre surface
 * (D11, ADR-0004 amendé).
 *
 * ⛔⛔ **Aucun texte ne se pose sur la scène.** Le `<main>` transparent de la
 * Phase 4 peignait le titre et la prose directement sur le canvas : le contraste
 * dépendait de ce qui passait derrière. Le panneau porte un fond opaque, et
 * c'est sur LUI que les contrastes sont calculés (`globals.css`).
 *
 * Deux dispositions :
 *
 * - `stage` — l'accueil, les sections et le contact (D15, P8-25, P8-27) : le contenu posé sur le fond
 *   de la page ; sur ordinateur, à gauche, et la scène dans un cadre à droite (`SceneFrame`),
 *   découpée à ce cadre — le texte ne la recouvre donc jamais. Sur mobile, le contenu seul (D16).
 * - `reading` — fiches, confidentialité, page introuvable : une colonne de lecture
 *   centrée. Une fiche peut porter une colonne latérale, et la carte dans son cadre (`inline`).
 *
 * ⭐ Composant serveur : aucun octet de JavaScript. La scène se cadre sur `SceneFrame`, mesuré
 * dans le DOM, jamais recopié ; `data-reading-panel` dit la disposition aux bancs de test.
 */
import type { ReactNode } from 'react'

import type { SectionName } from './site-nav'

import styles from './reading-panel.module.css'
import accents from './section-accent.module.css'

export function ReadingPanel({
  variant,
  accent,
  back,
  side,
  children,
}: {
  readonly variant: 'stage' | 'reading'
  /** La section de la page : son accent colore titres, liens et repères (D15). */
  readonly accent?: SectionName
  /** Le lien de retour vers la vue d'ensemble, absent sur l'accueil. */
  readonly back?: { readonly href: string; readonly label: string }
  /**
   * La colonne latérale d'une fiche (D15, P8-25, maquette `Augure`) : à droite sur ordinateur,
   * après le contenu sur mobile. Sans elle, la fiche garde une seule colonne.
   */
  readonly side?: ReactNode
  readonly children: ReactNode
}) {
  const content = (
    <>
      {back ? (
        <a className={styles.back} href={back.href}>
          <span aria-hidden="true">←</span> {back.label}
        </a>
      ) : null}
      {children}
    </>
  )

  return (
    <main
      id="main"
      data-reading-panel={variant}
      className={[
        styles[variant],
        side ? styles.withSide : '',
        back ? styles.fromTop : '',
        accent ? accents[accent] : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {side ? (
        <>
          <div className={styles.body}>{content}</div>
          <div className={styles.side}>{side}</div>
        </>
      ) : (
        content
      )}
    </main>
  )
}

/**
 * Le cadre de la scène (D15, P8-25) — un trait, rien d'autre : décoratif (`aria-hidden`),
 * transparent au pointeur. `data-scene-frame` est ce que mesure `SceneMount` pour cadrer la
 * caméra, poser les étiquettes et découper la scène DEDANS.
 *
 * - `fixed` : l'accueil, les sections et le contact, la scène à droite de l'écran ;
 * - `timeline` : le cadre fixe, moins haut pour la frise de la section Expériences ;
 * - `inline` : la colonne latérale d'une fiche, la carte au-dessus de « En bref » (maquette
 *   `Augure`) — la carte 3D elle-même, pas un dessin ;
 *
 * Les cadres sont masqués sous la largeur d'ordinateur : un téléphone n'a pas de carte (D16, qui
 * retire le cadre `flow` de l'accueil mobile que la maquette `Mobile` plaçait après les chiffres).
 */
const FRAME_CLASS = {
  fixed: styles.frame,
  timeline: styles.frameTimeline,
  inline: styles.frameInline,
}

export function SceneFrame({ placement }: { readonly placement: keyof typeof FRAME_CLASS }) {
  return <div data-scene-frame="" aria-hidden="true" className={FRAME_CLASS[placement]} />
}
