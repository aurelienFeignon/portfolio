/**
 * Les icônes du site, son manifeste et la couleur de la barre d'adresse (D15, P8-17),
 * déclarés UNE fois : le layout de chaque locale et la page introuvable globale, qui a son
 * propre `<html>` et ne traverse aucun layout, les reprennent tels quels.
 *
 * Fichiers statiques de `public/` : l'`.ico` porte 16, 32 et 48 px (en 16 px, une version
 * simplifiée, `›` et le curseur), le SVG sert les navigateurs qui le lisent. Ils remplacent
 * l'icône générée « AF » (`app/icon.tsx`), et `/favicon.ico` nu cesse d'être une 404
 * (arbitrage 5 de P4-08, `phase-4-log.md` : sa raison, « une copie figée de l'icône
 * générée », tombe avec l'icône générée).
 */
import type { Metadata, Viewport } from 'next'

import { BRAND } from '@/ui/brand-palette'

export const SITE_ICONS = {
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
} as const satisfies Metadata

/** La barre d'adresse des navigateurs mobiles prend le fond du site (D15). */
export const SITE_VIEWPORT = {
  themeColor: BRAND.background,
} as const satisfies Viewport
