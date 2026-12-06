/**
 * Accueil d'une locale (P4-03).
 *
 * **Ce qu'elle dit, et d'où ça vient.** Elle porte l'identité, une accroche, et
 * l'accès aux trois sections.
 *
 * ⭐⭐ **L'accroche est le profil du CV, mot pour mot** — décision **D7**,
 * tranchée le 2026-08-16. P4-03 avait refusé d'en écrire une, et c'était juste :
 * une prose sur le parcours d'Aurélien rédigée par une session aurait été une
 * affirmation sur quelqu'un que personne ne tient de lui. La page affichait donc
 * `site.description`, une méta-description — exact, et insuffisant. Ce texte-ci
 * ne vient pas d'une session : il est déjà publié par le PDF que ce site
 * distribue depuis la Phase 2.
 *
 * `site.description` reste ce qu'elle est — la description **de page**, lue par
 * `generateMetadata` et par l'image de partage. Les deux ne disent plus la même
 * chose, et c'est précisément ce que D7 corrigeait.
 *
 * Le sélecteur de langue reste rendu par la page : ses options dépendent de
 * l'endroit affiché, qu'un layout ne connaît pas.
 */
import type { Metadata } from 'next'

import { contentRepository } from '@/content/repository'
import { LOCALES } from '@/i18n/locales'
import { getMessages } from '@/i18n/messages'
import { contactPath, type PageLocation } from '@/routing/paths'
import { pageMetadata } from '@/seo/metadata'
import { PROFILES } from '@/seo/profiles'
import { JsonLd } from '@/ui/json-ld'
import { LanguageSwitcher } from '@/ui/language-switcher'
import { SectionGuide } from '@/ui/section-guide'

import { languageOptions } from '../language-options'
import { readLocale, type LocaleParams } from '../locale-param'
import { sectionLinks } from '../section-links'
import { homeStructuredData } from '../structured-data'

import home from './home.module.css'
import { formatKeyFigure, KEY_FIGURES } from './key-figures'

import lead from '@/ui/lead.module.css'
import page from '@/ui/page.module.css'
import { ReadingPanel, SceneFrame } from '@/ui/reading-panel'

const LOCATION: PageLocation = { kind: 'home' }

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await readLocale(params)
  const messages = getMessages(locale)

  return pageMetadata({
    locale,
    location: LOCATION,
    title: messages.site.name,
    description: messages.site.description,
    // L'accueil existe dans toutes les langues : on le dit, plutôt que de
    // compter sur un défaut qui serait faux pour toute page de détail (R-07).
    availableLocales: LOCALES,
    site: messages.site,
  })
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await readLocale(params)
  const messages = getMessages(locale)
  const structuredData = await homeStructuredData(contentRepository, locale)

  return (
    <ReadingPanel variant="home">
      <SceneFrame placement="fixed" />
      {/* `Person` et `WebSite` (P4-09). Dans le `main` et non dans le layout :
          seule la page sait qu'elle est l'accueil, et c'est le seul endroit qui
          les porte. */}
      <JsonLd data={structuredData} />
      <div className={home.intro}>
        <p className={page.eyebrow}>{messages.home.eyebrow}</p>
        <h1 className={page.display}>{messages.site.name}</h1>
        <p className={lead.lead}>{messages.site.intro}</p>
      </div>

      {/* Les liens principaux (D15) : le CV, que la page de contact envoie, puis les profils. */}
      <ul className={home.actions} role="list">
        <li>
          <a className={`${home.action} ${home.primary}`} href={contactPath(locale)}>
            {messages.nav.resume.lead} {messages.nav.resume.short}
          </a>
        </li>
        <li>
          <a className={home.action} href={PROFILES.linkedin} rel="me">
            LinkedIn
          </a>
        </li>
        <li>
          {/* Une icône, comme la maquette : le nom « GitHub » reste celui du lien (`aria-label`). */}
          <a
            className={`${home.action} ${home.icon}`}
            href={PROFILES.github}
            rel="me"
            aria-label="GitHub"
          >
            <GitHubMark />
            {/* Le nom en toutes lettres sur mobile (maquette `Mobile`), l'icône seule au-delà. */}
            <span className={home.iconLabel}>GitHub</span>
          </a>
        </li>
      </ul>

      <dl className={home.figures}>
        {KEY_FIGURES.map((figure) => {
          const text = messages.home.figures[figure.key]
          return (
            <div key={figure.key} className={home.figure}>
              <dt className={home.figureLabel}>{text.label}</dt>
              <dd className={home.figureValue} data-count>
                {formatKeyFigure(locale, figure, text)}
              </dd>
            </div>
          )
        })}
      </dl>

      {/* Sur mobile, la carte après les chiffres, comme la maquette (P8-25). */}
      <SceneFrame placement="flow" />

      <SectionGuide locale={locale} links={sectionLinks(locale)} />

      <LanguageSwitcher current={locale} options={languageOptions(LOCATION, LOCALES)} />
    </ReadingPanel>
  )
}

/** Le logo de GitHub (Octicons « mark-github », licence MIT), décoratif : le lien porte le nom. */
function GitHubMark() {
  return (
    <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 16 16">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  )
}
