/**
 * Demande du CV par e-mail (P10-06) — la **seule page rendue à la demande** du site.
 *
 * ⛔ **Elle doit l'être.** Le time-trap de P10-03 pose l'instant du rendu en champ caché ;
 * prérendue, la page porterait l'instant du build, toujours vieux de plus de 3 s, et le piège
 * laisserait tout passer. L'exception est nommée dans `src/routing/on-demand.ts` et confrontée au
 * build par `scripts/check-static-rendering.mts`. Elle n'est admissible que parce que rien ici ne
 * lit `content/` — ni la page, ni les layouts qu'elle traverse : l'invariant « aucune requête ne
 * lit le contenu » tient pour elle aussi.
 *
 * **Sans JavaScript.** Le formulaire natif et sa redirection (PRG) fonctionnent
 * indépendamment de la carte.
 *
 * La page est indexable. Une URL portant l’issue d’une soumission reste hors index.
 */
import type { Metadata } from 'next'

import { OUTCOME_PARAM, parseResumeOutcome } from '@/features/resume/request-resume'
import { HONEYPOT_FIELD, RENDERED_AT_FIELD } from '@/features/resume/schema'
import { LOCALES } from '@/i18n/locales'
import { getMessages } from '@/i18n/messages'
import { homePath, privacyPath, resumeDownloadPath } from '@/routing/paths'
import { pageMetadata } from '@/seo/metadata'
import { JsonLd } from '@/ui/json-ld'
import lead from '@/ui/lead.module.css'
import page from '@/ui/page.module.css'
import { ReadingPanel, SceneFrame } from '@/ui/reading-panel'

import { readLocale, type LocaleParams } from '../locale-param'
import { contactStructuredData } from '../structured-data'

import { submitResumeRequest } from './actions'
import styles from './contact.module.css'

export const dynamic = 'force-dynamic'

type ContactParams = LocaleParams & {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params, searchParams }: ContactParams): Promise<Metadata> {
  const locale = await readLocale(params)
  const { contact, site } = getMessages(locale)
  const metadata = pageMetadata({
    locale,
    location: { kind: 'contact' },
    title: contact.title,
    description: contact.description,
    availableLocales: LOCALES,
    site,
  })

  return (await searchParams)[OUTCOME_PARAM] === undefined
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } }
}

export default async function ContactPage({ params, searchParams }: ContactParams) {
  const locale = await readLocale(params)
  const { contact, overview, privacy } = getMessages(locale)
  const outcome = parseResumeOutcome((await searchParams)[OUTCOME_PARAM])

  return (
    <ReadingPanel variant="stage" back={{ href: homePath(locale), label: overview }}>
      <SceneFrame placement="fixed" />
      <JsonLd data={contactStructuredData(locale)} />
      <h1 className={page.title}>{contact.title}</h1>
      <p className={lead.lead}>{contact.intro}</p>

      {outcome !== null && (
        // `role="status"` : annoncé par un lecteur d'écran au chargement qui suit la redirection.
        <p className={styles.outcome} role="status" data-outcome={outcome}>
          {contact.outcomes[outcome]}
        </p>
      )}

      <form className={styles.form} action={submitResumeRequest.bind(null, locale)}>
        <label className={styles.field}>
          <span>{contact.emailLabel}</span>
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            inputMode="email"
          />
        </label>

        {/* Le honeypot (P10-03) : invisible, hors de l'arbre d'accessibilité, hors du parcours
            au clavier, et ignoré du remplissage automatique. */}
        <div className={styles.trap} aria-hidden="true">
          <label>
            {contact.honeypotLabel}
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {/* Écrit à CHAQUE requête : c'est toute la raison du rendu à la demande. */}
        <input
          type="hidden"
          name={RENDERED_AT_FIELD}
          // eslint-disable-next-line react-hooks/purity -- voulu : composant serveur rendu une fois par requête (force-dynamic), l'instant du rendu EST la donnée du time-trap (P10-03).
          value={String(Date.now())}
        />

        <button className={styles.submit} type="submit">
          {contact.submit}
        </button>

        {/* P10-18 (R-21) : l'adresse quitte le site, le visiteur le sait avant d'envoyer. */}
        <p className={styles.notice}>
          {contact.notice}{' '}
          <a className={styles.textLink} href={privacyPath(locale)}>
            {privacy.linkLabel}
          </a>
        </p>
      </form>

      {/* P10-08 : le même PDF que l'e-mail, pour qui ne veut pas donner son adresse. */}
      <p className={styles.download}>
        {contact.download.prompt}{' '}
        <a className={styles.textLink} href={resumeDownloadPath(locale)} type="application/pdf">
          {contact.download.label}
        </a>
      </p>
    </ReadingPanel>
  )
}
