import styles from './brand-mark.module.css'

/**
 * Le logo « terminal » `› af ▌` (D15, P8-17), en tracés : aucune police, donc
 * le même dessin partout. Décoratif (`aria-hidden`) : le lien qui le porte a
 * son nom en texte, à côté.
 *
 * Les couleurs viennent des tokens par les classes, jamais d'attributs en dur
 * (ADR-0010). Le curseur clignote, et se fige sous `prefers-reduced-motion`.
 * Source : dossier de passation des maquettes, `logo/logo-mark.svg`.
 */
export function BrandMark() {
  return (
    <svg className={styles.mark} aria-hidden="true" focusable="false" viewBox="2 17 58 30">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5">
        <path className={styles.prompt} d="M6 29.5 L13 36 L6 42.5" />
        <ellipse className={styles.letters} cx="23" cy="36" rx="6" ry="6.5" />
        <path className={styles.letters} d="M29 29.5 V42.5" />
        <path className={styles.letters} d="M38 42.5 V27 A6 6 0 0 1 44 21 H45.5 M34 30 H44" />
      </g>
      <rect className={styles.cursor} x="49" y="22" width="8" height="20.5" rx="1" />
    </svg>
  )
}
