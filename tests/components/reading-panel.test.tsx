/**
 * Le panneau de lecture (D11) — le seul contenant du contenu, sur sa propre
 * surface.
 *
 * ⭐ `data-reading-panel` porte la disposition, que les bancs E2E lisent.
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ReadingPanel } from '@/ui/reading-panel'

describe('le panneau de lecture', () => {
  it('est le `main` de la page, cible du lien d’évitement, et annonce sa disposition', () => {
    render(
      <ReadingPanel variant="stage">
        <h1>Expériences</h1>
      </ReadingPanel>,
    )

    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    expect(main).toHaveAttribute('data-reading-panel', 'stage')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Expériences')
  })

  it('n’a pas de lien de retour sur l’accueil', () => {
    render(<ReadingPanel variant="stage">contenu</ReadingPanel>)

    expect(screen.queryByRole('link')).toBeNull()
  })

  it('porte le retour demandé, flèche décorative exclue du nom accessible', () => {
    render(
      <ReadingPanel variant="reading" back={{ href: '/fr/projects', label: 'Projets' }}>
        contenu
      </ReadingPanel>,
    )

    expect(screen.getByRole('main')).toHaveAttribute('data-reading-panel', 'reading')
    const lien = screen.getByRole('link', { name: 'Projets' })
    expect(lien).toHaveAttribute('href', '/fr/projects')
  })
})
