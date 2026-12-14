/**
 * Composition des données structurées (P4-09).
 *
 * `src/seo/json-ld.ts` fabrique les nœuds ; ce module décide **lesquels une page
 * porte**, et va chercher ce qu'ils affirment — le dictionnaire pour les
 * libellés, le dépôt pour les compétences. C'est la seule décision à branches de
 * la tâche, et c'est pourquoi elle est ici plutôt que dans les six routes, qui
 * sont exclues de la couverture.
 */
import { describe, expect, it } from 'vitest'

import {
  breadcrumbStructuredData,
  homeStructuredData,
  projectStructuredData,
} from '@/app/[locale]/structured-data'
import type { ContentRepository } from '@/content/repository'
import type { JsonLdNode } from '@/seo/json-ld'
import { PROFILE_URLS } from '@/seo/profiles'

import { makeSkill } from '../../fixtures/builders/entities'
import { freezeSiteUrl } from '../../fixtures/site-url'

const ORIGIN = 'https://exemple.test'

freezeSiteUrl(ORIGIN)

/**
 * Un dépôt réduit à ce que la composition consulte.
 *
 * ⭐ Les compétences viennent de `makeSkill`, la fabrique du dépôt, et non d'un
 * objet écrit à la main : celle-ci passe par le **vrai schéma**, si bien que le
 * garde D2 ci-dessous s'exerce sur une entité de la même forme qu'en production —
 * `level`, `category`, `featured`, `body` et `file` compris. Un faux écrit à la
 * main aurait continué de rendre l'ancienne forme le jour où `Skill` change,
 * en silence. Relevé en revue.
 */
const repositoryWithSkills = (names: readonly string[]) =>
  ({
    getFeaturedSkills: async () =>
      names.map((name, index) => makeSkill({ slug: `s${index}`, name })),
  }) as unknown as ContentRepository

function nodeOfType(graph: readonly JsonLdNode[], type: string): JsonLdNode {
  const found = graph.find((node) => node['@type'] === type)

  expect(found, `aucun nœud « ${type} » dans le graphe`).toBeDefined()
  return found as JsonLdNode
}

describe('accueil', () => {
  it('porte la personne **et** le site, dans un seul graphe', async () => {
    const document = await homeStructuredData(repositoryWithSkills(['TypeScript']), 'fr')

    // Les types **et** leur ordre, en une assertion : `nodeOfType` affirme déjà
    // la présence, si bien qu'un `toBeDefined()` derrière lui ne peut pas rougir.
    expect(document['@graph'].map((node) => node['@type'])).toEqual(['Person', 'WebSite'])
  })

  it('lit l’intitulé de poste dans la langue de la page', async () => {
    const french = await homeStructuredData(repositoryWithSkills([]), 'fr')
    const english = await homeStructuredData(repositoryWithSkills([]), 'en')

    expect(nodeOfType(french['@graph'], 'Person')['jobTitle']).toBe(
      'Software Engineer — Full Stack & Applied AI',
    )
    expect(nodeOfType(english['@graph'], 'Person')['jobTitle']).toBe(
      'Software Engineer — Full Stack & Applied AI',
    )
  })

  it('décrit la personne par l’accroche, jamais par la description du site (D7)', async () => {
    /*
     * ⛔ La description du site parle des **rubriques** ; celle de la personne
     * est le profil du CV. Les confondre était un constat de revue de P4-09, et
     * le champ était resté vide plutôt que rempli avec la mauvaise valeur.
     */
    const document = await homeStructuredData(repositoryWithSkills([]), 'fr')
    const person = nodeOfType(document['@graph'], 'Person')
    const site = nodeOfType(document['@graph'], 'WebSite')

    expect(person['description']).not.toBe(site['description'])
    expect(person['description']).toContain('IA appliquée')
  })

  it('rattache la personne aux profils de la source unique', async () => {
    // Recopier les adresses ici ferait de ce test un second endroit où elles
    // sont écrites — c'est-à-dire exactement ce que `profiles.ts` empêche.
    const document = await homeStructuredData(repositoryWithSkills([]), 'fr')

    expect(nodeOfType(document['@graph'], 'Person')['sameAs']).toEqual(PROFILE_URLS)
  })

  it('déclare comme connues les compétences mises en avant, par leur nom', async () => {
    /*
     * ⭐ Le drapeau `featured` était jusqu'ici porté par le contenu et **lu par
     * personne** : `getFeaturedSkills` n'avait aucun appelant de production.
     * C'en est un.
     */
    const document = await homeStructuredData(
      repositoryWithSkills(['TypeScript', 'PostgreSQL']),
      'fr',
    )

    expect(nodeOfType(document['@graph'], 'Person')['knowsAbout']).toEqual([
      'TypeScript',
      'PostgreSQL',
    ])
  })

  it('n’émet aucun niveau de compétence, sous aucune forme', async () => {
    /*
     * ⛔ Décision **D2, ouverte** : les niveaux sont une auto-évaluation que
     * personne n'a relue. La page ne les affiche pas ; les données structurées ne
     * peuvent pas les publier par la porte de derrière. Le dépôt factice en
     * porte un exprès — sans quoi ce test ne pourrait pas échouer.
     */
    const document = await homeStructuredData(repositoryWithSkills(['TypeScript']), 'fr')

    /*
     * ⚠️ Une seule assertion, et c'est délibéré : la précédente y ajoutait
     * `not.toContain('"5"')`, qui **ne pouvait pas échouer** — la fabrique écrit
     * `level` en nombre, donc la sérialisation ne produit jamais cette
     * sous-chaîne, quoi que fasse le code sous test. Relevé en revue.
     */
    expect(JSON.stringify(document)).not.toContain('level')
  })

  it('ne porte pas de fil d’Ariane : l’accueil est la racine', async () => {
    const document = await homeStructuredData(repositoryWithSkills([]), 'fr')

    expect(document['@graph'].some((node) => node['@type'] === 'BreadcrumbList')).toBe(false)
  })
})

describe('page de section', () => {
  it('porte un fil d’Ariane de deux niveaux, dans la langue de la page', () => {
    const trail = nodeOfType(breadcrumbStructuredData('fr', 'projects')['@graph'], 'BreadcrumbList')

    expect(trail['itemListElement']).toEqual([
      expect.objectContaining({ position: 1, name: 'Aurélien Feignon', item: `${ORIGIN}/fr` }),
      expect.objectContaining({ position: 2, name: 'Projets', item: `${ORIGIN}/fr/projects` }),
    ])
  })

  it('nomme la section dans sa langue', () => {
    const trail = nodeOfType(breadcrumbStructuredData('en', 'skills')['@graph'], 'BreadcrumbList')

    expect(trail['itemListElement']).toEqual([
      expect.objectContaining({ item: `${ORIGIN}/en` }),
      expect.objectContaining({ name: 'Skills', item: `${ORIGIN}/en/skills` }),
    ])
  })
})

describe('fiche d’expérience', () => {
  /*
   * ⚠️ Construit **dans** chaque test, jamais dans le corps du `describe` : ce
   * dernier est évalué à la collecte, donc **avant** `beforeAll`, et le document
   * naîtrait avec l'origine de l'environnement ambiant au lieu de celle qu'on
   * fixe ici. Écrit d'abord dans le corps, et vu échouer pour cette raison.
   */
  const documentOf = () =>
    breadcrumbStructuredData('fr', 'experiences', { slug: 'askor', name: 'Lead développeur' })

  it('porte un fil d’Ariane de trois niveaux', () => {
    const trail = nodeOfType(documentOf()['@graph'], 'BreadcrumbList')

    expect(trail['itemListElement']).toEqual([
      expect.objectContaining({ position: 1, item: `${ORIGIN}/fr` }),
      expect.objectContaining({ position: 2, name: 'Expériences' }),
      expect.objectContaining({
        position: 3,
        name: 'Lead développeur',
        item: `${ORIGIN}/fr/experiences/askor`,
      }),
    ])
  })

  it('ne déclare **aucune** entité : une expérience n’est pas une œuvre', () => {
    /*
     * ⛔ Il n'existe pas de type schema.org honnête pour « un poste occupé ».
     * `CreativeWork` serait faux, et `Person.worksFor` affirmerait une
     * organisation — or l'une des deux expériences est le projet propre de
     * l'auteur, dont la société n'est pas constituée (`content/README.md`).
     * Le fil d'Ariane est ce qu'on peut dire de vrai.
     */
    expect(documentOf()['@graph']).toHaveLength(1)
  })
})

describe('fiche de projet', () => {
  const project = {
    slug: 'portfolio',
    title: 'Ce portfolio',
    summary: 'Un portfolio documentaire.',
    startedAt: '2026-08-11',
  }

  it('porte l’œuvre **et** son fil d’Ariane', () => {
    const graph = projectStructuredData('fr', project, ['TypeScript'])['@graph']

    expect(graph.map((node) => node['@type'])).toEqual(['CreativeWork', 'BreadcrumbList'])
  })

  it('nomme le projet dans le fil d’Ariane comme le titre de la page', () => {
    const trail = nodeOfType(projectStructuredData('fr', project, [])['@graph'], 'BreadcrumbList')

    expect(trail['itemListElement']).toEqual([
      expect.objectContaining({ position: 1 }),
      expect.objectContaining({ position: 2, name: 'Projets' }),
      expect.objectContaining({
        position: 3,
        name: 'Ce portfolio',
        item: `${ORIGIN}/fr/projects/portfolio`,
      }),
    ])
  })

  it('réémet la date de début **verbatim**, à sa précision (P4-17)', () => {
    const graph = projectStructuredData('fr', { ...project, startedAt: '2021' }, [])['@graph']

    expect(nodeOfType(graph, 'CreativeWork')['dateCreated']).toBe('2021')
  })

  it('reprend les libellés de technologies que la page affiche', () => {
    const graph = projectStructuredData('fr', project, ['TypeScript', 'Next.js'])['@graph']

    expect(nodeOfType(graph, 'CreativeWork')['keywords']).toEqual(['TypeScript', 'Next.js'])
  })

  it('n’annonce pas le dépôt du projet, que la page ne montre pas', () => {
    /*
     * ⛔ `content/` porte `links.repository`, et **aucune page ne le rend** —
     * dette relevée en P4-09. Une donnée structurée doit décrire ce que la page
     * affiche ; l'émettre ici publierait par les métadonnées un lien que le
     * visiteur ne peut pas suivre. Le jour où la fiche affiche ce lien, ce test
     * change en même temps que la vue.
     */
    expect(JSON.stringify(projectStructuredData('fr', project, []))).not.toContain('github.com')
  })
})
