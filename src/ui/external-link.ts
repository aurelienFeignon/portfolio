/**
 * Les attributs d'un lien qui quitte le portfolio — profils, dépôts, autorités : il s'ouvre dans
 * un nouvel onglet, et le site reste ouvert derrière (demande de l'utilisateur, 2026-12-08).
 *
 * `noopener` : la page ouverte n'obtient aucune prise sur celle-ci (`window.opener`). Les
 * navigateurs récents l'impliquent déjà avec `_blank` ; l'écrire ne coûte rien et vaut pour les
 * autres. Le référent, lui, est gardé : rien de ce qu'il dit n'est à cacher.
 *
 * ⛔ Pas pour un `mailto:` : il ouvre la messagerie, pas une page.
 */
export function externalLink(rel?: string): { readonly target: '_blank'; readonly rel: string } {
  return { target: '_blank', rel: rel === undefined ? 'noopener' : `${rel} noopener` }
}
