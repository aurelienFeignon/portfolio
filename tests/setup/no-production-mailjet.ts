/**
 * Garde-fou : la suite refuse de démarrer si des identifiants Mailjet sont dans l'environnement
 * (P10-09, `testing-strategy.md` §4.4).
 *
 * **Aucun test n'envoie de véritable e-mail.** Le premier rempart est le `fetch` injecté de
 * `MailjetResumeSender` ; celui-ci est le second, et il ne suppose rien du code testé. Une clé
 * présente dans l'environnement n'a de toute façon rien à faire là : il n'existe pas de clé
 * « de test », seulement celles du sous-compte `portfolio`, donc toute valeur est la production.
 *
 * ⭐ **Sans dépendance, et sans alias `@/`** : ce module est chargé comme `globalSetup` par vitest
 * ET par Playwright, avant que l'un ou l'autre n'ait résolu les alias du projet. La liste des
 * noms est confrontée à ce qu'exige `src/features/resume/runtime.ts` par un test unitaire.
 *
 * ⛔ Le message ne cite que des **noms**, jamais une valeur : un journal de CI est public.
 */

/** Les secrets de l'envoi, tels que les nomme le fichier d'environnement. */
export const MAILJET_CREDENTIAL_ENV = ['MAILJET_API_KEY', 'MAILJET_SECRET_KEY'] as const

/** Les noms des identifiants présents (une valeur blanche ne compte pas). */
export function mailjetCredentialsIn(
  env: Readonly<Record<string, string | undefined>>,
): readonly string[] {
  return MAILJET_CREDENTIAL_ENV.filter((name) => (env[name] ?? '').trim() !== '')
}

export default function refuseMailjetCredentials(): void {
  const present = mailjetCredentialsIn(process.env)
  if (present.length === 0) return

  throw new Error(
    `Identifiants Mailjet présents dans l'environnement des tests : ${present.join(', ')}. ` +
      'La suite refuse de démarrer, car un test pourrait envoyer un vrai e-mail (P10-09). ' +
      'Retirez ces variables de l’environnement avant de relancer.',
  )
}
