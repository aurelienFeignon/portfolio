/**
 * Pied de page du site (P4-02) : la mention de droits, les profils publics LinkedIn et
 * GitHub (D15), le lien de confidentialité (P10-18), et sur un téléphone le lien du CV, que
 * l'en-tête n'a plus la place de porter. C'est aussi le point de repère `contentinfo`.
 *
 * Le sélecteur de langue n'y vit pas : il dépend de la page affichée, et un layout qui ne la
 * connaît pas ne peut pas le construire.
 *
 * `year` est une prop plutôt qu'un `new Date()` interne : le composant reste
 * pur, donc testable sans figer l'horloge, et la valeur est de toute façon
 * gravée au build puisque toutes les routes sont prérendues.
 */
import { type Locale } from '../i18n/locales.ts'
import { getMessages } from '../i18n/messages/index.ts'

import { externalLink } from './external-link'

import styles from './site-footer.module.css'

export function SiteFooter({
  locale,
  year,
  privacyHref,
  resumeHref,
  profiles,
}: {
  readonly locale: Locale
  readonly year: number
  /** Construite par l'appelant : `ui` ne dépend pas de `routing` (`architecture.md` §1.2). */
  readonly privacyHref: string
  /** La page de contact, qui envoie le CV (D15) ; lien visible sur téléphone seulement. */
  readonly resumeHref: string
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
            <a className={styles.link} href={profiles.linkedin} {...externalLink('me')}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className={styles.link} href={profiles.github} {...externalLink('me')}>
              GitHub
            </a>
          </li>
          <li className={styles.phoneOnly}>
            <a className={styles.link} href={resumeHref}>
              {messages.nav.resume.lead} {messages.nav.resume.short}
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
