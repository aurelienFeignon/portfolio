/**
 * Les deux polices du site, **hébergées par lui** (D15, amendement d'ADR-0010).
 *
 * Inter pour le texte, JetBrains Mono pour les étiquettes et les chiffres. Les
 * maquettes les chargent depuis Google Fonts ; le site non : une requête vers
 * un tiers lui transmettrait l'adresse IP de chaque visiteur, à déclarer en page
 * de confidentialité. `next/font/local` sert les fichiers versionnés ici depuis
 * `/_next/static/media`, avec un cache d'un an.
 *
 * Fichiers : sous-ensemble **latin**, axe de graisse variable, tirés des paquets
 * `@fontsource-variable/inter` et `@fontsource-variable/jetbrains-mono` 5.3.0
 * (licence OFL 1.1, texte à côté des fichiers). Le sous-ensemble couvre le
 * français et l'anglais (`œ`, `«`, `’`, `…`, `€`) ; un glyphe absent, comme `→`,
 * est rendu par la police de repli, sans erreur.
 *
 * ⭐ Seule Inter est **préchargée** : elle porte le `h1`, donc le LCP. La
 * monospace ne sert qu'à des étiquettes ; la précharger ferait concurrence au
 * reste du premier rendu.
 *
 * `adjustFontFallback` (actif par défaut) ajuste la police de repli aux
 * métriques d'Inter : le texte ne saute pas quand la police arrive (CLS).
 */
import localFont from 'next/font/local'

export const inter = localFont({
  src: './fonts/inter-latin-wght.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
  preload: true,
})

export const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin-wght.woff2',
  weight: '100 800',
  display: 'swap',
  variable: '--font-jetbrains-mono',
  preload: false,
  // Pas de repli ajusté : Next ne sait l'aligner que sur Arial ou Times, deux polices à chasse
  // variable, dont les métriques iraient plus mal à une police à chasse fixe que le repli
  // `ui-monospace` de `--font-mono`. Les badges qui la portent sont courts : le décalage au
  // chargement reste de quelques pixels en largeur, sans changer la hauteur de ligne.
  adjustFontFallback: false,
})

/** Les classes qui déclarent les deux variables, à poser sur `<html>`. */
export const fontVariables = `${inter.variable} ${jetbrainsMono.variable}`
