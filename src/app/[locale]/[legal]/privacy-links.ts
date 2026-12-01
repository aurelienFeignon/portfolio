/**
 * Les deux adresses que la page de confidentialité publie (P10-18).
 *
 * Dans un module à part pour que le contrôle E2E des origines étrangères
 * (`share-metadata.spec.ts`) les **importe** au lieu de les recopier : chaque origine admise
 * y est nommée depuis sa source.
 */

/** L'adresse où exercer ses droits, choisie par l'utilisateur le 2026-12-01. */
export const PRIVACY_CONTACT = 'cv@aurelienfeignon.com'

/** L'autorité de contrôle française, pour une réclamation. */
export const CNIL_URL = 'https://www.cnil.fr/'
