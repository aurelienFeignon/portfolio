import type { ReactNode } from 'react'

import type { LocaleParams } from '../locale-param'
import { PlaceLayout } from '../place-layout'

/** L'en-tête du site sur la page de confidentialité (P10-18) : aucun lien n'y est marqué courant. */
export default function LegalLayout({
  children,
  params,
}: LocaleParams & { readonly children: ReactNode }) {
  return (
    <PlaceLayout params={params} current="privacy">
      {children}
    </PlaceLayout>
  )
}
