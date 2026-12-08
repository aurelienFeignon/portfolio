/**
 * La page de confidentialité (P10-18) — `/fr/confidentialite`, `/en/privacy`.
 *
 * **Un segment dynamique pour un segment traduit.** Next route par le système de fichiers : un
 * dossier `confidentialite/` servirait aussi `/en/confidentialite`. Ici, `generateStaticParams`
 * n'énumère que le segment de chaque langue, et `dynamicParams = false` (hérité du layout de
 * locale) fait de toute autre combinaison un 404. Les dossiers statiques voisins (`contact`,
 * `skills`…) restent prioritaires sur ce segment.
 *
 * Prérendue, au sitemap, avec `canonical` et `hreflang` : c'est une page ordinaire du site, liée
 * depuis le pied de page et depuis la mention du formulaire de contact.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { isLocale, LOCALES, type Locale } from '@/i18n/locales'
import { getMessages } from '@/i18n/messages'
import { homePath, privacySegment, type PageLocation } from '@/routing/paths'
import { pageMetadata } from '@/seo/metadata'
import accentLink from '@/ui/accent-link.module.css'
import { externalLink } from '@/ui/external-link'
import { JsonLd } from '@/ui/json-ld'
import { LanguageSwitcher } from '@/ui/language-switcher'
import lead from '@/ui/lead.module.css'
import page from '@/ui/page.module.css'
import { ReadingPanel } from '@/ui/reading-panel'

import { languageOptions } from '../language-options'
import { readLocale } from '../locale-param'
import { privacyStructuredData } from '../structured-data'

import { CNIL_URL, PRIVACY_CONTACT } from './privacy-links'

const LOCATION: PageLocation = { kind: 'privacy' }

interface LegalParams {
  readonly params: Promise<{ locale: string; legal: string }>
}

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return isLocale(params.locale) ? [{ legal: privacySegment(params.locale) }] : []
}

/** La locale, si le segment est bien celui de sa langue ; un 404 sinon. */
async function readLegalLocale(params: LegalParams['params']): Promise<Locale> {
  const locale = await readLocale(params)
  if ((await params).legal !== privacySegment(locale)) notFound()
  return locale
}

export async function generateMetadata({ params }: LegalParams): Promise<Metadata> {
  const locale = await readLegalLocale(params)
  const messages = getMessages(locale)

  return pageMetadata({
    locale,
    location: LOCATION,
    title: messages.privacy.title,
    description: messages.privacy.description,
    availableLocales: LOCALES,
    site: messages.site,
  })
}

export default async function PrivacyPage({ params }: LegalParams) {
  const locale = await readLegalLocale(params)
  const messages = getMessages(locale)
  const { privacy } = messages

  return (
    <ReadingPanel variant="reading" back={{ href: homePath(locale), label: messages.overview }}>
      <JsonLd data={privacyStructuredData(locale)} />
      <h1 className={page.title}>{privacy.title}</h1>
      <p className={lead.lead}>{privacy.intro}</p>

      <h2 className={page.sectionHeading}>{privacy.resume.heading}</h2>
      <p>{privacy.resume.body}</p>

      <h2 className={page.sectionHeading}>{privacy.hosting.heading}</h2>
      <p>{privacy.hosting.body}</p>

      <h2 className={page.sectionHeading}>{privacy.rights.heading}</h2>
      <p>{privacy.rights.controller}</p>
      <p>
        {privacy.rights.request}{' '}
        <a className={accentLink.textLink} href={`mailto:${PRIVACY_CONTACT}`}>
          {PRIVACY_CONTACT}
        </a>
        .
      </p>
      <p>
        {privacy.rights.complaint}{' '}
        <a className={accentLink.textLink} href={CNIL_URL} {...externalLink()}>
          cnil.fr
        </a>
        .
      </p>

      <LanguageSwitcher current={locale} options={languageOptions(LOCATION, LOCALES)} />
    </ReadingPanel>
  )
}
