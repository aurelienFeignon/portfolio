/**
 * Compétences, groupées par catégorie (P4-06).
 *
 * Les compétences n'ont **pas** de page de détail en v1 (`architecture.md` §4.1) :
 * elles ne figurent donc ni dans le sitemap comme entités, ni dans aucun
 * `hreflang` autre que celui de cette liste.
 *
 * Composition pure : le dépôt trie **et** regroupe (`getSkillsByCategory`),
 * `SkillList` met en forme. La route ne touche pas à `normalise.ts` — le dépôt
 * est la seule surface que les couches au-dessus connaissent, et une route qui
 * appelle une dérivation directement finirait par la refaire autrement.
 *
 * ⛔ **La projection vers `{ slug, name }` n'est pas une formalité de couches** —
 * le type de `SkillGroup` y suffirait, `Skill` lui étant structurellement
 * assignable. Elle retire physiquement `level` de ce que la vue reçoit, et c'est
 * la décision **D2** rendue structurelle : tant que l'auteur n'a pas relu ses
 * quarante niveaux, aucune vue ne peut les afficher, fût-ce par accident. Le
 * garde E2E dit la même chose du dehors ; celui-ci la rend impossible.
 */
import { contentRepository } from '@/content/repository'
import { getMessages } from '@/i18n/messages'
import { entityPath, homePath } from '@/routing/paths'
import type { Section } from '@/routing/sections'
import links from '@/ui/accent-link.module.css'
import { JsonLd } from '@/ui/json-ld'
import page from '@/ui/page.module.css'
import { SkillList } from '@/ui/skill-list'
import { ReadingPanel, SceneFrame } from '@/ui/reading-panel'

import { readLocale, type LocaleParams } from '../locale-param'
import styles from './skills.module.css'
import { sectionMetadata } from '../page-metadata'
import { breadcrumbStructuredData } from '../structured-data'

/*
 * ⭐ La section est nommée **une fois** par route. Elle l'était trois fois —
 * emplacement, métadonnées, données structurées — sans que rien ne relie les
 * trois : coller la valeur d'une autre section sur l'une d'elles compilait et
 * passait tous les gates. C'est la classe d'erreur que `page-metadata.ts` dit
 * exister pour fermer, et le câblage de P4-09 l'avait rouverte. Relevé en revue.
 */
const SECTION = 'skills' satisfies Section

export const generateMetadata = sectionMetadata(SECTION)

export default async function SkillsPage({ params }: LocaleParams) {
  const locale = await readLocale(params)
  const messages = getMessages(locale)
  const [groups, projects, experiences] = await Promise.all([
    contentRepository.getSkillsByCategory(locale),
    contentRepository.getAllProjects(locale),
    contentRepository.getAllExperiences(locale),
  ])
  const project = (slug: string) => {
    const item = projects.find((p) => p.slug === slug)
    return item && { href: entityPath(locale, 'projects', slug), label: item.title }
  }
  const experience = (slug: string) => {
    const item = experiences.find((e) => e.slug === slug)
    return item && { href: entityPath(locale, 'experiences', slug), label: item.company }
  }
  const examples = {
    software: [experience('askor'), project('portfolio')],
    backend: [experience('askor'), experience('augure')],
    ai: [project('augure'), project('dedale'), project('hephaistos3d')],
    operations: [project('infrastructure'), project('debian-host-audit')],
  }

  return (
    <ReadingPanel
      variant="stage"
      accent={SECTION}
      back={{ href: homePath(locale), label: messages.overview }}
    >
      <SceneFrame placement="fixed" />
      <JsonLd data={breadcrumbStructuredData(locale, SECTION)} />
      <p className={page.eyebrow}>{messages.sections[SECTION].tagline}</p>
      <h1 className={page.title} data-transition-title={SECTION}>
        {messages.sections[SECTION].name}
      </h1>
      <dl className={styles.domains}>
        {Object.entries(examples).map(([key, items]) => {
          const domain = messages.skills.domains[key as keyof typeof examples]
          return (
            <div key={key}>
              <dt>{domain.title}</dt>
              <dd>
                {domain.description}
                <div className={styles.examples}>
                  {items.map(
                    (item) =>
                      item && (
                        <a className={links.textLink} key={item.href} href={item.href}>
                          {item.label}
                        </a>
                      ),
                  )}
                </div>
              </dd>
            </div>
          )
        })}
      </dl>
      <SkillList
        locale={locale}
        groups={groups.map(({ category, skills }) => ({
          category,
          skills: skills.map(({ slug, name }) => ({ slug, name })),
        }))}
      />
    </ReadingPanel>
  )
}
