/**
 * Le bloc « Formation » de la page Expériences : les diplômes du CV, sous les
 * postes.
 *
 * Il reprend la carte d'une expérience — intitulé, « École · niveau », année —
 * sans lien : un diplôme n'a pas de fiche. Le titre du bloc est un `h2`, au
 * niveau des postes, et chaque diplôme un `h3` sous lui ; la liste, et elle
 * seule, porte le nom de ce titre (`aria-labelledby`) : le nommer deux fois le
 * ferait annoncer deux fois.
 */
import list from './experience-list.module.css'
import page from './page.module.css'
import styles from './education-list.module.css'
import { CompanyLine } from './company-line'

export interface EducationEntry {
  readonly title: string
  /** Un nombre, pas un texte : il ne se traduit pas. */
  readonly year: number
  readonly school: string
  readonly level: string
}

const HEADING_ID = 'education-heading'

export function EducationList({
  heading,
  items,
}: {
  readonly heading: string
  readonly items: readonly EducationEntry[]
}) {
  return (
    <div className={styles.block}>
      <h2 id={HEADING_ID} className={page.sectionHeading}>
        {heading}
      </h2>
      {/* `role="list"` : voir `bare-list.module.css`, la raison y vit une fois. */}
      <ul className={list.list} role="list" aria-labelledby={HEADING_ID}>
        {items.map(({ title, year, school, level }) => (
          <li key={`${title}-${year}`} className={list.item}>
            <h3 className={`${list.role} ${styles.title}`}>{title}</h3>
            <CompanyLine company={school} location={level} className={list.where} />
            <p className={styles.year}>
              <time dateTime={String(year)}>{year}</time>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
