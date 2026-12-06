/**
 * Deux affirmations que le site ne fait jamais (D15, 2026-12-04, décision de
 * l'utilisateur) : **« Senior »**, et **une disponibilité** (le départ n'est pas
 * annoncé). Le garde lit **tous** les textes des dictionnaires, en descendant
 * dans chaque objet : une clé ajoutée demain est couverte sans être nommée ici.
 *
 * ⚠️ Les dictionnaires emploient « indisponible » et « unavailable » dans un
 * autre sens (envoi en panne, page non traduite) : les motifs les laissent
 * passer, et le test le vérifie, sans quoi il serait vert pour une mauvaise
 * raison le jour où ces textes changeraient.
 */
import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/i18n/locales'
import { getMessages } from '@/i18n/messages'

const FORBIDDEN: readonly RegExp[] = [
  /\bsenior\b/i,
  // « haute disponibilité » et « high availability » sont du vocabulaire technique, pas une annonce.
  /(?<!in)(?<!haute )disponib/i,
  /\bavailable for\b|(?<!high )\bavailability\b|\b(?:open to|seeking) (?:new )?(?:work|opportunit|roles?\b)/i,
]

function everyText(value: unknown, path: string): Array<readonly [string, string]> {
  if (typeof value === 'string') return [[path, value]]
  if (typeof value === 'function') return []
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => everyText(child, `${path}.${key}`))
  }
  return []
}

describe('affirmations interdites (D15)', () => {
  it.each(LOCALES)('aucun texte de « %s » ne dit « Senior » ni une disponibilité', (locale) => {
    const texts = everyText(getMessages(locale), locale)
    expect(texts.length, 'aucun texte extrait').toBeGreaterThan(50)

    const offending = texts.filter(([, text]) => FORBIDDEN.some((pattern) => pattern.test(text)))
    expect(offending).toEqual([])
  })

  it('laisse passer les autres sens de « disponible »', () => {
    const otherSenses = [
      'L’envoi est momentanément indisponible.',
      'This page is not available in this language.',
      'Sending is temporarily unavailable.',
      'Architectures haute disponibilité',
      'High availability architectures',
      'The PDF is available to download.',
    ]
    for (const text of otherSenses) {
      expect(
        FORBIDDEN.some((pattern) => pattern.test(text)),
        text,
      ).toBe(false)
    }
  })

  it('reconnaît les formes à refuser', () => {
    const claims = [
      'Développeur Full Stack senior',
      'Senior Full Stack Developer',
      'Disponible dès janvier',
      'Available for new opportunities',
      'Open to work',
      'Open to new opportunities',
      'Seeking new roles',
      'Ma disponibilité : immédiate',
    ]
    for (const text of claims) {
      expect(
        FORBIDDEN.some((pattern) => pattern.test(text)),
        text,
      ).toBe(true)
    }
  })
})
