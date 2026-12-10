/**
 * Le bloc « Formation » de la page Expériences.
 *
 * Ce que ces tests gardent est la **forme** : un plan de document juste (le
 * bloc au niveau des postes, chaque diplôme sous lui), une liste nommée par son
 * titre, et l'année lisible par une machine.
 */
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EducationList } from '@/ui/education-list'

const ITEMS = [
  { title: 'Diplôme récent', year: 2022, school: 'Une école', level: 'Niveau 6' },
  { title: 'Diplôme ancien', year: 2021, school: 'Une école', level: 'Niveau 5' },
]

describe('bloc formation', () => {
  it('titre le bloc au niveau des postes, et chaque diplôme sous lui', () => {
    render(<EducationList heading="Formation" items={ITEMS} />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Formation')
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Diplôme récent',
      'Diplôme ancien',
    ])
  })

  it('nomme la liste par son titre, et ne lie vers aucune fiche', () => {
    render(<EducationList heading="Formation" items={ITEMS} />)

    const list = screen.getByRole('list', { name: 'Formation' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
    expect(within(list).queryByRole('link')).not.toBeInTheDocument()
  })

  it('situe chaque diplôme — « école · niveau » — et date son année', () => {
    render(<EducationList heading="Formation" items={ITEMS.slice(0, 1)} />)

    expect(screen.getByText('Une école · Niveau 6')).toBeVisible()
    expect(screen.getByText('2022').closest('time')).toHaveAttribute('datetime', '2022')
  })
})
