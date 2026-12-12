import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

import { encodedMap, FlattenMap } from '@jridgewell/trace-mapping'

// Turbopack 16.5 produit des cartes indexées. Lighthouse 13.7 attend les
// mappings à la racine. Recalculer les positions à partir des offsets de
// chaque section préserve les sources et les références des chunks.
const root = '.next/static/chunks'
for (const file of await readdir(root, { recursive: true })) {
  if (!file.endsWith('.js.map')) continue
  const path = join(root, file)
  const map = JSON.parse(await readFile(path, 'utf8'))
  if (Array.isArray(map.sections)) {
    await writeFile(path, JSON.stringify(encodedMap(FlattenMap(map))))
  }
}
