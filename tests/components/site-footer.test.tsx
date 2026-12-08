/**
 * Pied de page (P4-02) — `testing-strategy.md` §4.5.
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SiteFooter } from '@/ui/site-footer'

const PROFILES = {
  github: 'https://github.com/exemple',
  linkedin: 'https://www.linkedin.com/in/exemple/',
}

/** Le pied de page tel que le layout le rend, avec les chemins de la locale. */
function renderFooter(locale: 'fr' | 'en' = 'fr') {
  return render(
    <SiteFooter
      locale={locale}
      year={2026}
      privacyHref={locale === 'fr' ? '/fr/confidentialite' : '/en/privacy'}
      resumeHref={`/${locale}/contact`}
      profiles={PROFILES}
    />,
  )
}

describe('pied de page', () => {
  it('est le point de repère d’informations complémentaires', () => {
    renderFooter()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('porte la mention de droits, avec l’année qu’on lui donne', () => {
    // L'année est une **prop** et non un `new Date()` interne : un composant qui
    // lit l'horloge n'est pas testable sans la figer, et la valeur est de toute
    // façon gravée au build puisque tout est prérendu.
    renderFooter()

    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Aurélien Feignon')
  })

  it('lie la page de confidentialité qu’on lui donne (P10-18)', () => {
    renderFooter('en')

    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/en/privacy')
  })

  it('ne porte pas de navigation, qui appartient à l’en-tête', () => {
    renderFooter()

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })

  it('lie les deux profils qu’on lui donne, comme ceux de l’auteur (D15)', () => {
    renderFooter()

    for (const [name, href] of [
      ['LinkedIn', PROFILES.linkedin],
      ['GitHub', PROFILES.github],
    ] as const) {
      const link = screen.getByRole('link', { name })
      expect(link).toHaveAttribute('href', href)
      // `me` : le profil de l'auteur ; `noopener` et `_blank` : un lien qui quitte le site.
      expect(link.getAttribute('rel')?.split(' ')).toEqual(
        expect.arrayContaining(['me', 'noopener']),
      )
      expect(link).toHaveAttribute('target', '_blank')
    }
  })

  it('lie la page de contact, qui envoie le CV (le lien n’est visible que sur téléphone)', () => {
    renderFooter('en')

    expect(screen.getByRole('link', { name: 'Get my résumé' })).toHaveAttribute(
      'href',
      '/en/contact',
    )
  })
})
