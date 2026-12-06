/**
 * Les animations d'accueil de la refonte (D15, P8-21, `carte-mere.md` §13), en fonctions pures :
 * le déchiffrage des étiquettes (animation 3), les compteurs des chiffres clés (animation 4), et
 * la règle « une fois par visite » du démarrage (animation 2).
 *
 * ⛔ Aucune ne joue sous mouvement réduit : la condition est la décision `motion`, pas le palier
 * (`resolve.ts`). C'est l'appelant (`use-visit-motion.ts`) qui la tient.
 */

/** Les signes du déchiffrage : majuscules, chiffres et quelques symboles de terminal. */
export const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/'

/**
 * Une image du déchiffrage : les `progress × longueur` premiers caractères sont déjà les bons,
 * les suivants sont tirés au hasard. Les espaces et les points médians restent en place, pour que
 * le mot garde sa forme. `progress` est borné à [0, 1] ; à 1, le texte final.
 */
export function scrambleFrame(final: string, progress: number, random: () => number): string {
  const p = Math.min(1, Math.max(0, progress))
  if (p >= 1) return final
  const settled = p * final.length
  let out = ''
  for (let i = 0; i < final.length; i++) {
    const ch = final[i]!
    if (ch === ' ' || ch === '·' || i < settled) {
      out += ch
      continue
    }
    out += SCRAMBLE_CHARS[Math.floor(random() * SCRAMBLE_CHARS.length)] ?? ch
  }
  return out
}

/** Le ralenti de fin des compteurs : rapide au départ, posé à l'arrivée. */
export function easeOutCubic(progress: number): number {
  const p = Math.min(1, Math.max(0, progress))
  return 1 - (1 - p) ** 3
}

/**
 * Le nombre d'un chiffre clé déjà formaté (« +1 000 », « 1,000+ », « ~3 000 », « 5 ans ») : la
 * première suite de chiffres, avec ses séparateurs de milliers (espace fine insécable, espace
 * insécable, virgule, point). L'espace ordinaire n'en est pas un : « 5 ans » donne 5.
 */
const NUMBER = /\d(?:[\d\u202f\u00a0,.]*\d)?/

/**
 * Une image d'un compteur : le texte final, son nombre remplacé par la valeur atteinte à
 * `progress` (ralentie), formatée dans la langue de la page. À 1, le texte final exact ; sans
 * nombre, le texte tel quel.
 */
export function countFrame(final: string, progress: number, locale: string): string {
  const match = NUMBER.exec(final)
  if (match === null || progress >= 1) return final
  const target = Number(match[0].replace(/\D/g, ''))
  const value = Math.round(target * easeOutCubic(progress))
  return final.replace(match[0], new Intl.NumberFormat(locale).format(value))
}

/**
 * « Une fois par visite » (§13) : retenu EN MÉMOIRE, pour le document — la navigation côté client
 * garde le module, un rechargement le remet à zéro. Aucun `sessionStorage` ni cookie, que la page
 * de confidentialité devrait sinon déclarer. Rend `true` la première fois seulement.
 */
let visitStarted = false

export function claimVisitStart(): boolean {
  if (visitStarted) return false
  visitStarted = true
  return true
}

/** Pour les tests seulement : un nouveau document. */
export function resetVisitForTests(): void {
  visitStarted = false
}
