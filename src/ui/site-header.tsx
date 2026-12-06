/**
 * En-tête du site : la marque et la navigation principale (P4-02).
 *
 * **La marque est le lien d'accueil**, et il n'y a pas de second lien
 * « Accueil » dans la navigation. Doubler la cible aurait ajouté une clé de
 * dictionnaire (`nav.home`, retirée en Phase 3 précisément parce que rien ne la
 * rendait) et un second chemin vers la même page, que les lecteurs d'écran
 * annoncent deux fois. Le texte visible **est** le nom accessible : aucun
 * `aria-label` ne vient le remplacer, ce qu'interdit WCAG 2.5.3 (« label in
 * name »).
 *
 * `current` dit où se trouve le visiteur. C'est une valeur et non un booléen
 * séparé : deux props pour une seule information finiraient par se contredire.
 *
 * Elle est **requise**. Tout endroit du site en a une — les six layouts la
 * déclarent —, et une prop optionnelle aurait décrit un état que rien ne peut
 * produire, testable seulement en le fabriquant. `SiteNav`, lui, la garde
 * facultative : là, l'absence est réelle.
 *
 * ⚠️ **Trois endroits ne sont pas une section.** Les deux premiers pour des raisons opposées :
 * L'accueil n'en est aucune parce qu'il les contient toutes : c'est la **marque**
 * qui y est marquée. La page introuvable (P4-07) n'en est aucune parce que le
 * visiteur **n'est nulle part** : rien n'y est marqué. Lui donner `'home'`
 * aurait annoncé « page courante » sur un lien qui mène ailleurs — la faute
 * exacte que la revue de P4-02 a relevée sur les pages de détail. La page de contact
 * (P10-06) n'est pas dans la navigation : c'est le bouton du CV (D15), qui y mène, qui y est
 * marqué. La page de confidentialité (P10-18) n'est dans aucun des deux : rien n'y est marqué.
 *
 * Comme `SiteNav`, ce composant reçoit ses **liens tout faits** — `ui` ne peut
 * pas importer `routing` (`architecture.md` §1.2), et c'est ce qui le rend
 * testable sans rien savoir du routage.
 */
import { LOCALE_NAMES, type Locale } from '../i18n/locales.ts'
import { getMessages } from '../i18n/messages/index.ts'

import { BrandMark } from './brand-mark'
import styles from './site-header.module.css'
import { SiteNav, type SectionLink, type SectionName } from './site-nav'

/**
 * Le lien vers l'autre langue (D15, P8-18) : l'ÉQUIVALENT DE L'ENDROIT, pas de la page. Le
 * layout ne connaît que l'endroit (`place-layout.tsx`), et le savoir plus finement imposerait un
 * composant client, donc du JavaScript sur toutes les routes (ADR-0010, contrainte 1). Depuis
 * une fiche, il mène donc à la section dans l'autre langue ; le sélecteur du bas de la fiche
 * (`LanguageSwitcher`) garde la cible exacte.
 */
export interface HeaderLanguage {
  readonly locale: Locale
  readonly href: string
}

/** Où se trouve le visiteur — une section, ou l'un des trois endroits qui n'en sont pas. */
export type CurrentPlace = SectionName | 'home' | 'notFound' | 'contact' | 'privacy'

export function SiteHeader({
  locale,
  homeHref,
  resumeHref,
  links,
  current,
  language,
}: {
  readonly locale: Locale
  readonly homeHref: string
  /** La page de contact, qui envoie le CV (D15). Construite par l'appelant : `ui → routing` est interdit. */
  readonly resumeHref: string
  readonly links: readonly SectionLink[]
  readonly current: CurrentPlace
  readonly language: HeaderLanguage
}) {
  const messages = getMessages(locale)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href={homeHref}
          {...(current === 'home' ? { 'aria-current': 'page' as const } : {})}
        >
          {/* Le logo se nomme « af » (voir `BrandMark`). Sur un téléphone, il tient seul la
              place et le nom reste dans le nom ACCESSIBLE du lien, masqué à l'œil (P8-05). */}
          <BrandMark />
          <span className={styles.name}>{messages.site.name}</span>
        </a>
        {/* Propagation par étalement conditionnel plutôt que par `undefined` :
            `exactOptionalPropertyTypes` distingue « prop absente » de « prop à
            `undefined` », et seule la première est permise ici.
            La condition énumère les endroits qui ne sont pas une section : c'est
            aussi ce qui narrow `current` en `SectionName` pour `SiteNav`, si
            bien qu'un sixième endroit oublié ici ne compile pas. */}
        <SiteNav
          locale={locale}
          links={links}
          {...(current === 'home' ||
          current === 'notFound' ||
          current === 'contact' ||
          current === 'privacy'
            ? {}
            : { current })}
        />
        {/* La langue affichée, sur ordinateur (maquette : « | FR EN », D15, P8-25) : un repère
            visuel, pas un lien — décoratif, le lien d'à côté porte seul l'information utile. */}
        <span className={styles.currentLanguage} aria-hidden="true">
          {locale.toUpperCase()}
        </span>
        {/* « EN » à l'œil, « EN English » au lecteur d'écran : le nom accessible CONTIENT le
            texte visible (WCAG 2.5.3). `lang` pour la prononciation, `hrefLang` pour la cible. */}
        <a
          className={styles.language}
          href={language.href}
          lang={language.locale}
          hrefLang={language.locale}
        >
          {language.locale.toUpperCase()}{' '}
          <span className={styles.languageName}>{LOCALE_NAMES[language.locale]}</span>
        </a>
        <a
          className={styles.resume}
          href={resumeHref}
          {...(current === 'contact' ? { 'aria-current': 'page' as const } : {})}
        >
          {/* L'espace HORS de l'enveloppe : dedans, le calcul du nom accessible le perd
              (« Recevoir leCV »). Et le tout dans un `span` : le lien est un conteneur flex, où
              un espace entre deux éléments n'est pas dessiné — l'écran affichait « leCV ». */}
          <span>
            <span className={styles.resumeLead}>{messages.nav.resume.lead}</span>{' '}
            {messages.nav.resume.short}
          </span>
        </a>
      </div>
    </header>
  )
}
