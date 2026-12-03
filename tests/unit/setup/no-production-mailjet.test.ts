/**
 * Le garde-fou contre des identifiants Mailjet dans l'environnement des tests (P10-09).
 */
import { afterEach, describe, expect, it, vi } from 'vitest'

import { readMailjetConfig } from '@/features/resume/runtime'

import refuseMailjetCredentials, {
  MAILJET_CREDENTIAL_ENV,
  mailjetCredentialsIn,
} from '../../setup/no-production-mailjet'

const ENVOI = {
  MAILJET_API_KEY: 'cle-factice',
  MAILJET_SECRET_KEY: 'secret-factice',
  RESUME_SENDER_EMAIL: 'cv@exemple.test',
  RESUME_SENDER_NAME: 'Expéditeur',
  RESUME_SEND_TIMEOUT_MS: '10000',
  RESUME_SIGNATURE_GITHUB_URL: 'https://github.com/exemple',
  RESUME_SIGNATURE_LINKEDIN_URL: 'https://www.linkedin.com/in/exemple',
}

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('mailjetCredentialsIn', () => {
  it('ne voit rien dans un environnement sans identifiant', () => {
    expect(mailjetCredentialsIn({})).toEqual([])
  })

  it('ignore une valeur vide ou blanche', () => {
    expect(mailjetCredentialsIn({ MAILJET_API_KEY: '', MAILJET_SECRET_KEY: '  ' })).toEqual([])
  })

  it('nomme chaque identifiant présent', () => {
    expect(mailjetCredentialsIn({ MAILJET_SECRET_KEY: 'x' })).toEqual(['MAILJET_SECRET_KEY'])
    expect(mailjetCredentialsIn({ MAILJET_API_KEY: 'x', MAILJET_SECRET_KEY: 'y' })).toEqual([
      'MAILJET_API_KEY',
      'MAILJET_SECRET_KEY',
    ])
  })
})

describe('refuseMailjetCredentials', () => {
  it('laisse démarrer la suite sans identifiant', () => {
    vi.stubEnv('MAILJET_API_KEY', '')
    vi.stubEnv('MAILJET_SECRET_KEY', '')

    expect(() => refuseMailjetCredentials()).not.toThrow()
  })

  it('refuse de démarrer, en nommant la variable sans jamais en citer la valeur', () => {
    vi.stubEnv('MAILJET_API_KEY', 'valeur-secrete-de-production')

    expect(() => refuseMailjetCredentials()).toThrow(/MAILJET_API_KEY/)
    expect(() => refuseMailjetCredentials()).not.toThrow(/valeur-secrete-de-production/)
  })
})

describe('la liste du garde-fou suit ce qu’exige l’envoi', () => {
  // Une variable renommée côté `runtime.ts` sans l'être ici rendrait le garde-fou aveugle.
  it.each(MAILJET_CREDENTIAL_ENV)('%s est exigée par readMailjetConfig', (name) => {
    const sans = { ...ENVOI, [name]: undefined }

    expect(readMailjetConfig(sans)).toEqual({ invalid: [name] })
  })
})
