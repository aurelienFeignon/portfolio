/**
 * La même page dans les autres langues (P3-07, P3-08).
 *
 * **Une seule fonction pour deux usages**, parce qu'ils posent la même question
 * et qu'ils doivent y répondre pareil :
 *
 * | Consommateur | Ce qu'il lit |
 * |---|---|
 * | `hreflang` (P3-07) | `path`, en ignorant les `null` — R-07 |
 * | `sitemap.xml` (P3-08) | idem |
 *
 * S'ils calculaient chacun leur réponse, le jour où l'un dérive le `hreflang`
 * annoncerait une page que le sitemap ignore. C'est exactement la panne que le risque R-07 décrit : une
 * promesse fausse faite à un moteur de recherche.
 *
 * La fonction est **pure**. Les locales réellement disponibles lui sont données
 * (`getContentLocales`, P2-05) : `src/routing` ne lit pas de fichier, et ne peut
 * pas importer `src/content` (`architecture.md` §1.2).
 */
import { LOCALES, type Locale } from '../i18n/locales.ts'

import { pathFor, type PageLocation } from './paths.ts'

export interface LocaleAlternate {
  readonly locale: Locale
  /**
   * Le chemin de **cette** page dans cette locale, ou `null` si elle n'y existe
   * pas. Un `null` ne doit jamais devenir un `hreflang`.
   */
  readonly path: string | null
}

/**
 * Une alternative dont la page **existe** : c'est le vocabulaire central de
 * R-07, et le seul que `hreflang` et le sitemap ont le droit d'annoncer.
 */
export type TranslatedAlternate = LocaleAlternate & { readonly path: string }

/**
 * @param availableLocales Les locales où l'entité existe réellement.
 * **Obligatoire** : un défaut « toutes les locales » serait juste pour l'accueil
 * et les sections, et faux pour toute entité — l'oublier annoncerait un
 * `hreflang` vers une traduction absente. L'accueil et les sections passent donc
 * `LOCALES` explicitement.
 */
export function localeAlternates(
  location: PageLocation,
  availableLocales: readonly Locale[],
): readonly LocaleAlternate[] {
  // L'ordre est celui de `LOCALES`, jamais celui de `availableLocales` : un
  // sitemap ou un jeu de balises `hreflang` ne doit pas changer d'ordre d'un
  // build à l'autre, sinon chaque déploiement produit un diff qui ne dit rien.
  return LOCALES.map((locale) => ({
    locale,
    path: availableLocales.includes(locale) ? pathFor(locale, location) : null,
  }))
}

/** Les seules locales qu'un `hreflang` ou un sitemap a le droit d'annoncer (R-07). */
export function translatedAlternates(
  location: PageLocation,
  availableLocales: readonly Locale[],
): readonly TranslatedAlternate[] {
  return localeAlternates(location, availableLocales).filter(
    (alternate): alternate is TranslatedAlternate => alternate.path !== null,
  )
}
