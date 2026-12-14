/**
 * P2-05 — l'API de lecture du contenu.
 *
 * Le dépôt testé est construit sur les fixtures, jamais sur `content/`.
 */
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { createContentLoader } from '@/content/loader'
import { createContentRepository } from '@/content/repository'
import { createContentSource } from '@/content/source'

import { makeExperienceFrontmatter } from '../../fixtures/builders/frontmatter'

const FIXTURES = join(process.cwd(), 'tests', 'fixtures', 'content', 'valid')

const repository = () => createContentRepository(createContentLoader(createContentSource(FIXTURES)))

describe('lecture par type', () => {
  it('rend les projets d’une locale, du plus récent au plus ancien', async () => {
    const projects = await repository().getAllProjects('fr')

    // `portfolio` est en cours, `augure` est terminé : l'ordre vient de P2-06.
    expect(projects.map((project) => project.slug)).toEqual(['portfolio', 'augure'])
  })

  it('rend les expériences d’une locale', async () => {
    const experiences = await repository().getAllExperiences('fr')

    expect(experiences.map((experience) => experience.company)).toEqual(['Evea'])
  })

  it('place les expériences à la une en tête et conserve la chronologie des autres', async () => {
    const loader = createContentLoader({
      async read(locale, type) {
        return ['recent', 'older', 'featured'].map((slug, index) => ({
          locale,
          type,
          slug,
          file: slug + '.md',
          body: '',
          frontmatter: makeExperienceFrontmatter({
            slug,
            startedAt: String(2025 - index),
            featured: slug === 'featured',
          }),
        }))
      },
    })
    const entries = await createContentRepository(loader).getAllExperiences('fr')
    expect(entries.map((item) => item.slug)).toEqual(['featured', 'recent', 'older'])
  })

  it('rend les compétences d’une locale', async () => {
    const skills = await repository().getAllSkills('fr')

    // Ordre de P2-06 : `language` avant `infrastructure`.
    expect(skills.map((skill) => skill.slug)).toEqual(['typescript', 'postgresql'])
  })

  it('rend d’un seul appel ce que lit la carte mère, dans l’ordre des lectures par type', async () => {
    const board = await repository().getAllForBoard('fr')

    expect(board.skills.map((skill) => skill.slug)).toEqual(['typescript', 'postgresql'])
    expect(board.experiences.map((experience) => experience.company)).toEqual(['Evea'])
    expect(board.projects.map((project) => project.slug)).toEqual(['portfolio', 'augure'])
  })

  it('rend une liste vide là où la locale n’a pas ce type de contenu', async () => {
    await expect(repository().getAllExperiences('en')).resolves.toEqual([])
  })

  it('ne laisse pas fuir le contenu d’une locale vers l’autre', async () => {
    const french = await repository().getProjectBySlug('fr', 'augure')
    const english = await repository().getProjectBySlug('en', 'augure')

    expect(french?.summary).toContain('gestion documentaire')
    expect(english?.summary).toContain('document management')
  })
})

describe('lecture par slug', () => {
  it('trouve un projet par son slug', async () => {
    const project = await repository().getProjectBySlug('fr', 'augure')

    expect(project?.title).toBe('Augure')
  })

  it('trouve une expérience et une compétence par leur slug', async () => {
    expect((await repository().getExperienceBySlug('fr', 'evea'))?.role).toBe(
      'Développeur Full-Stack',
    )
    expect((await repository().getSkillBySlug('fr', 'typescript'))?.name).toBe('TypeScript')
  })

  it.each([
    ['un projet', 'getProjectBySlug'],
    ['une expérience', 'getExperienceBySlug'],
    ['une compétence', 'getSkillBySlug'],
  ] as const)('rend `null` pour %s inconnue plutôt que de lever', async (_label, method) => {
    await expect(repository()[method]('fr', 'inexistant')).resolves.toBeNull()
  })

  it('rend `null` quand l’entité n’existe que dans l’autre locale', async () => {
    await expect(repository().getProjectBySlug('en', 'portfolio')).resolves.toBeNull()
  })
})

describe('locales d’une entité', () => {
  it('rend les deux locales quand l’entité est traduite', async () => {
    await expect(repository().getContentLocales('projects', 'augure')).resolves.toEqual([
      'fr',
      'en',
    ])
  })

  it('ne rend que la locale existante quand la traduction manque', async () => {
    await expect(repository().getContentLocales('projects', 'portfolio')).resolves.toEqual(['fr'])
  })

  it('rend une liste vide pour une entité inconnue', async () => {
    await expect(repository().getContentLocales('projects', 'inexistant')).resolves.toEqual([])
  })

  it('rend les locales dans un ordre stable', async () => {
    const first = await repository().getContentLocales('skills', 'typescript')
    const second = await repository().getContentLocales('skills', 'typescript')

    expect(first).toEqual(['fr', 'en'])
    expect(second).toEqual(first)
  })
})

describe('dérivations exposées par le dépôt', () => {
  it('marque en cours un projet sans date de fin', async () => {
    const ongoing = await repository().getProjectBySlug('fr', 'portfolio')
    const finished = await repository().getProjectBySlug('fr', 'augure')

    expect(ongoing?.isOngoing).toBe(true)
    expect(finished?.isOngoing).toBe(false)
  })

  it('marque en cours une expérience sans date de fin', async () => {
    const experience = await repository().getExperienceBySlug('fr', 'evea')

    expect(experience?.isOngoing).toBe(true)
  })

  it('ne rend que les compétences mises en avant', async () => {
    const featured = await repository().getFeaturedSkills('fr')

    expect(featured.map((skill) => skill.slug)).toEqual(['typescript'])
  })

  it('résout les slugs de compétence en libellés, dans l’ordre reçu', async () => {
    // Les `technologies` d'un projet ou d'une expérience sont des **slugs** :
    // c'est ce qui fait du type `Skill` le référentiel de la couche. Les deux
    // pages de détail doivent les afficher, et P4-04 avait construit la table
    // dans une route — le second appelant existant, elle remonte ici.
    // ⚠️ **Deux** slugs, dans l'ordre inverse de celui que `bySkillOrder` rendrait :
    // avec un seul, un `filter(...).map(...)` rendrait l'ordre du dépôt et ce
    // test resterait vert. L'ordre reçu est celui du frontmatter, qui est la
    // décision de l'auteur.
    const labels = await repository().getTechnologyLabels('fr', {
      technologies: ['postgresql', 'typescript'],
      file: 'content/fr/projects/exemple.mdx',
    })

    expect(labels).toEqual(['PostgreSQL', 'TypeScript'])
  })

  it('lève sur un slug de compétence inconnu, plutôt que de se replier dessus', async () => {
    // ⭐ Le gate d'intégrité (P2-07) rend ce cas impossible : il casse le build
    // avant. Un repli silencieux sur le slug aurait donc masqué la panne du
    // gate, pas celle du contenu — et c'est le genre de repli qui vieillit sans
    // jamais être exercé. La décision se prend **une fois**, ici.
    // L'erreur nomme le fichier qui **porte la référence** : `skills/inconnu.md`
    // n'existe pas, par construction — c'est la référence qui est fautive.
    await expect(
      repository().getTechnologyLabels('fr', {
        technologies: ['inconnu'],
        file: 'content/fr/projects/exemple.mdx',
      }),
    ).rejects.toThrow(/content\/fr\/projects\/exemple\.mdx.*inconnu/s)
  })

  it('place les expériences à la une en tête et conserve la chronologie des autres', async () => {
    const loader = createContentLoader({
      async read(locale, type) {
        return ['recent', 'older', 'featured'].map((slug, index) => ({
          locale,
          type,
          slug,
          file: slug + '.md',
          body: '',
          frontmatter: makeExperienceFrontmatter({
            slug,
            startedAt: String(2025 - index),
            featured: slug === 'featured',
          }),
        }))
      },
    })
    const entries = await createContentRepository(loader).getAllExperiences('fr')
    expect(entries.map((item) => item.slug)).toEqual(['featured', 'recent', 'older'])
  })

  it('rend les compétences groupées par catégorie, sans catégorie vide', async () => {
    // Le dépôt est la **seule** surface que connaissent les couches au-dessus :
    // le groupement passe par lui, et non par un appel direct à `normalise.ts`
    // depuis une route. Sans cette méthode, la clause d'exclusivité écrite en
    // tête de `repository.ts` aurait été fausse dès le premier contournement.
    const groups = await repository().getSkillsByCategory('fr')

    expect(groups.length).toBeGreaterThan(0)
    for (const group of groups) {
      expect(group.skills.length).toBeGreaterThan(0)
      for (const skill of group.skills) {
        expect(skill.category).toBe(group.category)
      }
    }
  })
})
