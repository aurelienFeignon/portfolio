/**
 * Détail d'un projet (P3-02, P3-07).
 *
 * C'est **cette route** que le critère de sortie de la phase vise :
 * `/fr/projects/augure` et `/en/projects/augure` doivent résoudre chacune leur
 * contenu, indépendamment, sans fuite de l'une vers l'autre.
 *
 * ⭐⭐ **C'est la première page du site à rendre un corps MDX** (P4-05), donc celle
 * qui fait entrer le compilateur dans l'image de production. Rien n'en part vers
 * le client : `renderMdx` s'exécute au build, et le budget de bundle le mesure.
 *
 * Le corps est rendu dans un conteneur `prose` — le seul endroit du dépôt où des
 * sélecteurs d'éléments sont légitimes, puisque le balisage vient du contenu et
 * ne peut porter aucune classe (ADR-0010, règle 1 : l'exception est bornée à ce
 * conteneur).
 *
 * Pas de `dynamicParams = false` ici : la valeur est **héritée** du segment
 * parent, et une sonde a montré que la redéclarer ne change rien (voir
 * `phase-3-log.md` §10.2). Ce qui protège réellement cette route est le gate
 * `scripts/check-static-rendering.mts`.
 */
import { notFound } from 'next/navigation'

import { contentRepository } from '@/content/repository'
import { getMessages } from '@/i18n/messages'
import { entityPath, sectionPath, type PageLocation } from '@/routing/paths'
import links from '@/ui/accent-link.module.css'
import { DateRange } from '@/ui/date-range'
import { externalLink } from '@/ui/external-link'
import {
  DetailAchievements,
  DetailFacts,
  DetailFigures,
  DetailJourney,
  DetailPills,
} from '@/ui/detail-extras'
import { JsonLd } from '@/ui/json-ld'
import { LanguageSwitcher } from '@/ui/language-switcher'
import { Prose } from '@/ui/mdx/prose'
import extras from '@/ui/detail-extras.module.css'
import page from '@/ui/page.module.css'
import { TechnologySection } from '@/ui/technology-section'
import { ReadingPanel, SceneFrame } from '@/ui/reading-panel'

import { languageOptions } from '../../language-options'
import { nextEntry } from '../../next-entry'
import { readEntityParams, staticSlugParams, type EntityParams } from '../../locale-param'
import { entityMetadata } from '../../page-metadata'
import { projectStructuredData } from '../../structured-data'

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return staticSlugParams(params, (locale) => contentRepository.getAllProjects(locale))
}

function locationOf(slug: string): PageLocation {
  return { kind: 'entity', section: 'projects', slug }
}

export async function generateMetadata({ params }: EntityParams) {
  const { locale, slug } = await readEntityParams(params)
  const project = await contentRepository.getProjectBySlug(locale, slug)

  // Le rendu appellera `notFound()` : inutile de dupliquer la décision ici, et
  // surtout pas de fabriquer des métadonnées pour une page qui n'existe pas.
  if (project === null) return {}

  return entityMetadata(contentRepository, {
    locale,
    section: 'projects',
    slug,
    title: project.title,
    description: project.summary,
  })
}

export default async function ProjectPage({ params }: EntityParams) {
  const { locale, slug } = await readEntityParams(params)
  const project = await contentRepository.getProjectBySlug(locale, slug)

  // Un slug inconnu est une route inconnue, pas une erreur (`architecture.md` §10).
  if (project === null) notFound()

  const [available, technologies, all, origin] = await Promise.all([
    contentRepository.getContentLocales('projects', slug),
    contentRepository.getTechnologyLabels(locale, project),
    contentRepository.getAllProjects(locale),
    project.experience ? contentRepository.getExperienceBySlug(locale, project.experience) : null,
  ])
  const messages = getMessages(locale)
  const facts = messages.project.facts
  // Le projet suivant, dans l'ordre de la page Projets.
  const following = nextEntry(all, slug)

  const period = (
    <DateRange locale={locale} startedAt={project.startedAt} endedAt={project.endedAt} />
  )
  const setting = facts.types[project.type]

  return (
    <ReadingPanel
      variant="reading"
      accent="projects"
      back={{ href: sectionPath(locale, 'projects'), label: messages.sections.projects.name }}
      side={
        <>
          {/* La carte 3D, cadrée sur les projets, celui-ci allumé (P8-27, modèle `Augure`). */}
          <SceneFrame placement="inline" />
          <DetailFacts
            label={facts.label}
            facts={[
              { label: facts.setting, value: setting },
              { label: facts.period, value: period },
              // L'expérience où le projet est né (`experience` du contenu), quand il en a une.
              ...(origin
                ? [
                    {
                      label: facts.origin,
                      value: (
                        <a
                          className={links.textLink}
                          href={entityPath(locale, 'experiences', origin.slug)}
                        >
                          {origin.company}
                        </a>
                      ),
                    },
                  ]
                : []),
              // Le dépôt public, quand il y en a un — le « Code » de la fiche d'expérience.
              ...(project.links?.repository
                ? [
                    {
                      label: facts.code,
                      value: (
                        <a
                          className={links.textLink}
                          href={project.links.repository}
                          {...externalLink()}
                        >
                          {messages.projectRepository}
                        </a>
                      ),
                    },
                  ]
                : []),
            ]}
            next={
              following
                ? {
                    href: entityPath(locale, 'projects', following.slug),
                    label: facts.next,
                    title: following.title,
                  }
                : null
            }
          />
        </>
      }
    >
      {/* `CreativeWork` et `BreadcrumbList` (P4-09). Les mots-clés sont les
          libellés **résolus** que la fiche affiche plus bas, jamais les slugs. */}
      <JsonLd data={projectStructuredData(locale, project, technologies)} />
      <h1 className={page.title}>{project.title}</h1>
      <p className={extras.tagline}>{project.summary}</p>
      {/* Période, cadre, et les deux premières technologies — comme la fiche d'expérience. */}
      <DetailPills pills={[period, setting, technologies.slice(0, 2).join(' · ')]} />

      {/* Les blocs facultatifs de la refonte (D15, P8-22) : rien n'est rendu sans le champ. */}
      <DetailFigures figures={project.figures} />
      <DetailJourney journey={project.journey} id="journey" />
      {project.achievements && (
        <section aria-labelledby="achievements">
          <h2 className={extras.heading} id="achievements">
            {messages.experience.highlights}
          </h2>
          <DetailAchievements themes={project.achievements} />
        </section>
      )}

      <Prose source={project.body} file={project.file} />

      <TechnologySection locale={locale} labels={technologies} />

      <LanguageSwitcher current={locale} options={languageOptions(locationOf(slug), available)} />
    </ReadingPanel>
  )
}
