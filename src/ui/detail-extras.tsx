/**
 * Les blocs facultatifs des fiches de la refonte (D15, P8-22), sur le modèle de
 * `maquettes/Augure.dc.html` : les chiffres, le parcours en étapes, les réalisations par thème.
 * Chacun ne rend rien quand la fiche ne porte pas le champ (`detailExtrasShape`).
 *
 * Les titres de section viennent de l'appelant ou du contenu : `ui` ne lit pas le contenu, il
 * reçoit des valeurs déjà validées par le schéma.
 */
import styles from './detail-extras.module.css'

export interface DetailFigure {
  readonly value: string
  readonly label: string
}

/** Jusqu'à quatre chiffres, valeur au-dessus du libellé (le `<dt>` reste lu en premier). */
export function DetailFigures({
  figures,
}: {
  readonly figures: readonly DetailFigure[] | undefined
}) {
  if (!figures) return null

  return (
    <dl className={styles.figures}>
      {figures.map(({ value, label }) => (
        <div key={label} className={styles.figure}>
          <dt className={styles.figureLabel}>{label}</dt>
          <dd className={styles.figureValue}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export interface Journey {
  readonly title: string
  readonly summary: string
  readonly steps: readonly string[]
}

/** Le parcours (« Le parcours d'une hypothèse ») : une liste ORDONNÉE, numérotée par le CSS. */
export function DetailJourney({
  journey,
  id,
}: {
  readonly journey: Journey | undefined
  readonly id: string
}) {
  if (!journey) return null

  return (
    <section className={styles.block} aria-labelledby={id}>
      <h2 className={styles.heading} id={id}>
        {journey.title}
      </h2>
      <p className={styles.summary}>{journey.summary}</p>
      <ol className={styles.steps} role="list">
        {journey.steps.map((step, index) => (
          <li key={`${index}-${step}`} className={styles.step}>
            {step}
          </li>
        ))}
      </ol>
    </section>
  )
}

export interface AchievementTheme {
  readonly theme: string
  readonly items: readonly string[]
}

/** Les réalisations par thème, en grille de cartes ; chaque thème est un `h3`. */
export function DetailAchievements({ themes }: { readonly themes: readonly AchievementTheme[] }) {
  return (
    <div className={styles.themes}>
      {themes.map(({ theme, items }) => (
        <div key={theme} className={styles.theme}>
          <h3 className={styles.themeTitle}>{theme}</h3>
          <ul className={styles.themeItems}>
            {items.map((item, index) => (
              <li key={`${index}-${item}`}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
