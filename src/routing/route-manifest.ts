/**
 * **Fichier généré — ne pas éditer à la main.**
 *
 * Produit par `scripts/generate-route-manifest.mts` avant chaque `next build`,
 * puis confronté au build par `check-static-rendering.mts` : deux énumérations
 * qui divergent sont la panne que décrit R-07.
 *
 * Il existe pour que `src/proxy.ts` sache ce que le serveur peut servir sans
 * lire le disque — ni `content/` ni `public/` ne sont interrogeables depuis une
 * fonction de proxy, et `content/` n'est même pas dans l'image de production.
 */

/** Les **pages** du site. Toute autre URL est réécrite vers la page introuvable. */
export const SERVED_PATHS: readonly string[] = [
  '/en',
  '/en/contact',
  '/en/experiences',
  '/en/experiences/askor',
  '/en/experiences/augure',
  '/en/privacy',
  '/en/projects',
  '/en/projects/askor',
  '/en/projects/augure',
  '/en/projects/debian-host-audit',
  '/en/projects/dedale',
  '/en/projects/hephaistos3d',
  '/en/projects/infrastructure',
  '/en/projects/ncm',
  '/en/projects/portfolio',
  '/en/skills',
  '/fr',
  '/fr/confidentialite',
  '/fr/contact',
  '/fr/experiences',
  '/fr/experiences/askor',
  '/fr/experiences/augure',
  '/fr/projects',
  '/fr/projects/askor',
  '/fr/projects/augure',
  '/fr/projects/debian-host-audit',
  '/fr/projects/dedale',
  '/fr/projects/hephaistos3d',
  '/fr/projects/infrastructure',
  '/fr/projects/ncm',
  '/fr/projects/portfolio',
  '/fr/skills',
]

/**
 * Ce que le serveur sert **sans que ce soit une page** : les fichiers de
 * `public/` et les routes-poignées de l'App Router.
 *
 * ⛔ Sans cette liste, le proxy ne pouvait distinguer un fichier réel d'une URL
 * inventée qu'à l'extension — et une adresse inconnue portant un point
 * (`/wp-login.php`, `/cv.pdf`) échappait alors à la réécriture pour recevoir la
 * 404 interne de Next, hors du layout racine, donc **sans `lang`**.
 */
export const PASSTHROUGH_PATHS: readonly string[] = [
  '/README.md',
  '/apple-touch-icon.png',
  '/en/opengraph-image',
  '/favicon.ico',
  '/favicon.svg',
  '/fr/opengraph-image',
  '/icon-192.png',
  '/icon-512.png',
  '/resume/cv-en.pdf',
  '/resume/cv-fr.pdf',
  '/robots.txt',
  '/site.webmanifest',
  '/sitemap.xml',
]
