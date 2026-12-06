/**
 * Les chiffres clés de l'accueil (D15, P8-19) : la valeur du CV, formatée selon la locale et
 * placée dans le gabarit du dictionnaire.
 */
import { describe, expect, it } from 'vitest'

import { formatKeyFigure, KEY_FIGURES } from '@/app/[locale]/(home)/key-figures'
import { getMessages } from '@/i18n/messages'

const NARROW_NBSP = ' '

function shown(locale: 'fr' | 'en') {
  const { figures } = getMessages(locale).home
  return KEY_FIGURES.map((figure) => {
    const text = figures[figure.key]
    return formatKeyFigure(locale, figure, 'template' in text ? text.template : undefined)
  })
}

describe('chiffres clés', () => {
  it('rend les quatre chiffres du CV, en français', () => {
    expect(shown('fr')).toEqual(['5 ans', `+1${NARROW_NBSP}000`, '27', `~3${NARROW_NBSP}000`])
  })

  it('suit les conventions anglaises', () => {
    expect(shown('en')).toEqual(['5 years', '1,000+', '27', '~3,000'])
  })

  it('a un libellé dans chaque langue pour chaque chiffre', () => {
    for (const locale of ['fr', 'en'] as const) {
      const { figures } = getMessages(locale).home
      for (const { key } of KEY_FIGURES) expect(figures[key].label).not.toBe('')
    }
  })
})
