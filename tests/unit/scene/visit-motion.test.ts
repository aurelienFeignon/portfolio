/**
 * Les animations d'accueil (P8-21) : le déchiffrage, les compteurs et la règle « une fois par
 * visite » (`carte-mere.md` §13).
 */
import { beforeEach, describe, expect, it } from 'vitest'

import {
  claimVisitStart,
  countFrame,
  easeOutCubic,
  resetVisitForTests,
  SCRAMBLE_CHARS,
  scrambleFrame,
} from '@/scene/state/visit-motion'

describe('scrambleFrame', () => {
  it('rend le texte final à la fin, et au-delà', () => {
    expect(scrambleFrame('Projets', 1, Math.random)).toBe('Projets')
    expect(scrambleFrame('Projets', 3, Math.random)).toBe('Projets')
  })

  it('garde les espaces et les points médians, tire les autres signes', () => {
    const frame = scrambleFrame('Agents LLM · IA', 0, () => 0)
    expect(frame).toBe('AAAAAA AAA · AA'.replace(/A/g, SCRAMBLE_CHARS[0]!))
  })

  it('fixe les premiers caractères à mesure que le déchiffrage avance', () => {
    expect(scrambleFrame('abcd', 0.5, () => 0).slice(0, 2)).toBe('ab')
  })
})

describe('countFrame', () => {
  it('part de 0 et arrive au texte final exact', () => {
    expect(countFrame('+1\u202f000', 0, 'fr')).toBe('+0')
    expect(countFrame('+1\u202f000', 1, 'fr')).toBe('+1\u202f000')
    expect(countFrame('1,000+', 0, 'en')).toBe('0+')
  })

  it('ne prend pas l’espace ordinaire pour un séparateur de milliers', () => {
    expect(countFrame('5 ans', 0, 'fr')).toBe('0 ans')
  })

  it('garde le préfixe et ralentit vers la fin', () => {
    expect(countFrame('~3\u202f000', 0.5, 'fr')).toBe(
      `~${new Intl.NumberFormat('fr').format(Math.round(3000 * easeOutCubic(0.5)))}`,
    )
  })

  it('laisse tel quel un texte sans nombre', () => {
    expect(countFrame('beaucoup', 0.3, 'fr')).toBe('beaucoup')
  })
})

describe('claimVisitStart', () => {
  beforeEach(resetVisitForTests)

  it('ne rend vrai qu’une fois par document', () => {
    expect(claimVisitStart()).toBe(true)
    expect(claimVisitStart()).toBe(false)
  })
})
