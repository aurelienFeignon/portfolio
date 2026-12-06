/**
 * Les quatre chiffres clés de l'accueil (D15, P8-19).
 *
 * ⭐ **Ils viennent du CV de l'utilisateur**, qui les a confirmés (D15) : « 5 ans »
 * d'expérience, « +1 000 utilisateurs » d'Askor, « 27 outils métier » de l'assistant
 * d'Augure, « ~3 000 tests ». Changer une valeur ici impose de la changer dans le CV.
 *
 * Les valeurs sont communes aux deux langues ; le libellé et le gabarit d'affichage sont
 * dans les dictionnaires (`home.figures`). Elles restent des nombres pour que les compteurs
 * animés (P8-21) puissent compter jusqu'à elles.
 */
import type { Locale } from '@/i18n/locales'
import type { Messages } from '@/i18n/messages'

export type KeyFigureKey = keyof Messages['home']['figures']

export interface KeyFigure {
  readonly key: KeyFigureKey
  readonly value: number
  /** « ~3 000 » : le CV donne un ordre de grandeur, pas un compte exact. */
  readonly approximate?: true
}

export const KEY_FIGURES: readonly KeyFigure[] = [
  { key: 'years', value: 5 },
  { key: 'askorUsers', value: 1000 },
  { key: 'agentTools', value: 27 },
  { key: 'tests', value: 3000, approximate: true },
]

/** « 1 000 » en français (espace fine insécable), « 1,000 » en anglais, dans son gabarit. */
export function formatKeyFigure(
  locale: Locale,
  figure: KeyFigure,
  text: Messages['home']['figures'][KeyFigureKey],
): string {
  const number = new Intl.NumberFormat(locale).format(figure.value)
  const shown = figure.approximate ? `~${number}` : number
  return 'template' in text ? text.template.replace('{n}', shown) : shown
}
