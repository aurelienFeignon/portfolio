/**
 * La même page dans les autres langues (P3-07, P3-08) — risque R-07.
 */
import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/i18n/locales'
import { localeAlternates, translatedAlternates } from '@/routing/alternates'
import type { PageLocation } from '@/routing/paths'

const HOME: PageLocation = { kind: 'home' }
const SECTION: PageLocation = { kind: 'section', section: 'projects' }
const ENTITY: PageLocation = { kind: 'entity', section: 'projects', slug: 'augure' }

describe('alternatives de locale', () => {
  it('donne une entrée par locale déclarée, dans l’ordre de LOCALES', () => {
    expect(localeAlternates(HOME, LOCALES).map((alternate) => alternate.locale)).toEqual([
      'fr',
      'en',
    ])
  })

  it('conserve cet ordre quel que soit celui des locales disponibles', () => {
    // Sinon le sitemap et les balises `hreflang` changeraient d'ordre d'un build
    // à l'autre, produisant un diff qui ne dit rien.
    const alternates = localeAlternates(ENTITY, ['en', 'fr'])
    expect(alternates.map((alternate) => alternate.locale)).toEqual(['fr', 'en'])
  })

  describe('pages qui existent toujours', () => {
    it.each([
      ['accueil', HOME, ['/fr', '/en']],
      ['section', SECTION, ['/fr/projects', '/en/projects']],
    ])('%s : les deux locales sont traduites', (_name, location, expected) => {
      const alternates = localeAlternates(location as PageLocation, LOCALES)

      expect(alternates.map((alternate) => alternate.path)).toEqual(expected)
    })
  })

  describe('entité traduite dans les deux langues', () => {
    const alternates = localeAlternates(ENTITY, ['fr', 'en'])

    it('rend un chemin par locale, chacun désignant sa propre page', () => {
      expect(alternates.map((alternate) => alternate.path)).toEqual([
        '/fr/projects/augure',
        '/en/projects/augure',
      ])
    })
  })

  describe('entité absente d’une locale (R-07)', () => {
    const alternates = localeAlternates(ENTITY, ['fr'])
    const english = alternates.find((alternate) => alternate.locale === 'en')

    it('n’annonce aucun chemin vers la page inexistante', () => {
      expect(english?.path).toBeNull()
    })

    it('laisse la locale présente intacte', () => {
      const french = alternates.find((alternate) => alternate.locale === 'fr')
      expect(french?.path).toBe('/fr/projects/augure')
    })
  })

  describe('ce qu’un hreflang et un sitemap ont le droit d’annoncer', () => {
    it('ne retient que les locales réellement présentes', () => {
      expect(translatedAlternates(ENTITY, ['fr']).map((alternate) => alternate.path)).toEqual([
        '/fr/projects/augure',
      ])
    })

    it('retient les deux quand les deux existent', () => {
      expect(translatedAlternates(ENTITY, ['fr', 'en'])).toHaveLength(2)
    })

    it('ne rend rien si l’entité n’existe nulle part', () => {
      expect(translatedAlternates(ENTITY, [])).toEqual([])
    })

    it('n’annonce jamais un chemin nul', () => {
      for (const alternate of translatedAlternates(ENTITY, ['fr'])) {
        expect(alternate.path).not.toBeNull()
      }
    })
  })
})
