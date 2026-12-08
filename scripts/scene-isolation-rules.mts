/**
 * P8-15i — les motifs que lit `check-scene-isolation.mts` pour la carte mère, séparés du script
 * pour qu'un test puisse les éprouver sans build (le script, lui, s'exécute à l'import).
 *
 * - `generated/` : le plan versionné (`board-plan.<locale>.json`) ne se charge que depuis le chunk
 *   3D, jamais à la première visite ;
 * - `state/board/` : le module pur du plan ne sert qu'au générateur (`make board`) — aucune
 *   **valeur** n'en doit atterrir dans un chunk, ni de première visite ni 3D. Les types y sont
 *   effacés, donc invisibles ici, comme il se doit. `board-render/` n'est PAS `board/`.
 */
const PLAN_GENERE = /(^|\/)src\/scene\/generated\//
const MODULE_PLAN_PUR = /(^|\/)src\/scene\/state\/board\//

/** Les sources d'une map qui sont le plan versionné (JSON de la carte). */
export const sourcesPlanGenere = (sources: readonly string[]): string[] =>
  sources.filter((source) => PLAN_GENERE.test(source))

/** Les sources d'une map qui sont une valeur du module pur du plan. */
export const sourcesModulePlanPur = (sources: readonly string[]): string[] =>
  sources.filter((source) => MODULE_PLAN_PUR.test(source))

/** Une source map, plate (`sources`) ou indexée (`sections`, spec ECMA-426 §« Index source map »). */
export interface SourceMapLue {
  readonly sources?: readonly (string | null)[]
  readonly sections?: readonly { readonly map?: SourceMapLue }[]
}

/**
 * Toutes les sources d'une map, quelle que soit sa forme.
 *
 * ⚠️ Next 16.5 (Turbopack) émet des maps **indexées** : `sources` y est présent mais VIDE, les vraies
 * sources sont dans `sections[].map.sources`. Ne lire que `sources` rendait le garde aveugle : son
 * témoin l'a vu (« aucun des 19 chunks ne porte de module 3D », PR #151), pas une régression de
 * l'isolation — `three` était bien dans deux chunks différés.
 */
export const sourcesDeLaMap = (map: SourceMapLue): string[] => [
  ...(map.sources ?? []).filter((source): source is string => typeof source === 'string'),
  ...(map.sections ?? []).flatMap((section) =>
    section.map === undefined ? [] : sourcesDeLaMap(section.map),
  ),
]
