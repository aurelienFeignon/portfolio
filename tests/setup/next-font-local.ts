/**
 * Doublure de `next/font/local` pour vitest (D15, P8-16).
 *
 * `localFont` n'existe qu'à travers le compilateur de Next, qui remplace l'appel
 * au build par les classes de la police : importé tel quel, le module n'exporte
 * pas de fonction, et tout composant qui touche `src/ui/fonts.ts` échoue à
 * l'import. Les tests lisent des rôles et des textes, jamais une police : la
 * doublure rend des noms stables, et la variable CSS demandée.
 */
interface LocalFontOptions {
  readonly variable?: string
}

export default function localFont(options: LocalFontOptions) {
  return {
    className: 'test-font',
    variable: options.variable ? 'test-font-variable' : '',
    style: { fontFamily: 'test-font' },
  }
}
