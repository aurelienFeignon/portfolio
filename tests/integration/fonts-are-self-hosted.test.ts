/**
 * Les polices sont hébergées par le site, jamais chargées depuis un tiers (D15,
 * amendement d'ADR-0010). Les maquettes chargent Google Fonts : une requête
 * vers un tiers lui transmettrait l'adresse IP de chaque visiteur, et la page de
 * confidentialité ne la déclare pas.
 *
 * Le garde lit tout `src/`, code et feuilles de style. Il lit aussi les
 * commentaires, et c'est voulu : ce dépôt n'en a aucun qui nomme ces hôtes, et
 * un futur commentaire qui les nommerait peut le faire en les écrivant autrement.
 */
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

const SOURCE_DIR = join(process.cwd(), 'src')
const THIRD_PARTY =
  /fonts\.googleapis\.com|fonts\.gstatic\.com|next\/font\/google|use\.typekit\.net/

describe('polices hébergées par le site', () => {
  it('aucun fichier de `src/` ne charge une police depuis un tiers', async () => {
    const entries = await readdir(SOURCE_DIR, { recursive: true, withFileTypes: true })
    const files = entries.filter(
      (entry) => entry.isFile() && /\.(?:[cm]?[jt]sx?|css)$/.test(entry.name),
    )
    expect(files.length, 'aucun fichier lu').toBeGreaterThan(50)

    const offending: string[] = []
    for (const entry of files) {
      const path = join(entry.parentPath, entry.name)
      if (THIRD_PARTY.test(await readFile(path, 'utf8')))
        offending.push(path.slice(SOURCE_DIR.length + 1))
    }

    expect(offending).toEqual([])
  })
})
