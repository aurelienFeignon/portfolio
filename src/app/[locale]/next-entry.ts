/**
 * L'entrée qui suit `slug` dans la liste d'une section — « Expérience suivante », « Projet
 * suivant » (D15, P8-22, P8-27). Aucune après la dernière, ni pour un slug absent.
 */
export function nextEntry<T extends { readonly slug: string }>(
  all: readonly T[],
  slug: string,
): T | undefined {
  const index = all.findIndex((entry) => entry.slug === slug)
  return index === -1 ? undefined : all[index + 1]
}
