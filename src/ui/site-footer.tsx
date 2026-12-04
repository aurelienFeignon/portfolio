/**
 * Pied de page du site (P4-02).
 *
 * Volontairement pauvre, et pour une raison : ce qu'un pied de page contient
 * d'ordinaire n'existe pas encore ici. Le sélecteur de langue dépend de la page
 * affichée — il ne peut pas vivre dans un layout qui ne la connaît pas — et la
 * page de contact est en Phase 10. Y poser des liens morts ou une mention
 * traduite que personne ne lit coûterait une clé de dictionnaire pour rien
 * (`fr.ts` : aucune clé n'est écrite en prévision d'un usage).
 *
 * Il reste donc la mention de droits, qui est la seule information réelle — et
 * le point de repère `contentinfo`, que l'audit de P4-10 vérifiera.
 *
 * `year` est une prop plutôt qu'un `new Date()` interne : le composant reste
 * pur, donc testable sans figer l'horloge, et la valeur est de toute façon
 * gravée au build puisque toutes les routes sont prérendues.
 */
import { type Locale } from '../i18n/locales.ts'
import { getMessages } from '../i18n/messages/index.ts'

import styles from './site-footer.module.css'

export function SiteFooter({
  locale,
  year,
  privacyHref,
  profiles,
}: {
  readonly locale: Locale
  readonly year: number
  /** Construite par l'appelant : `ui` ne dépend pas de `routing` (`architecture.md` §1.2). */
  readonly privacyHref: string
  /** Les profils publics (D15) ; leurs adresses vivent dans `src/seo/profiles.ts`. */
  readonly profiles: { readonly github: string; readonly linkedin: string }
}) {
  const messages = getMessages(locale)

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <small className={styles.note}>
          © {year} {messages.site.name}
        </small>
        {/* LinkedIn et GitHub sont des noms propres, identiques dans les deux langues.
            `rel="me"` : ces profils sont ceux de l'auteur du site (D15). */}
        <ul className={styles.links} role="list">
          <li>
            <a className={styles.link} href={profiles.linkedin} rel="me">
              LinkedIn
            </a>
          </li>
          <li>
            <a className={styles.link} href={profiles.github} rel="me">
              GitHub
            </a>
          </li>
          <li>
            <a className={styles.link} href={privacyHref}>
              {messages.privacy.linkLabel}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
