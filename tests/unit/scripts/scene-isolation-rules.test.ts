import { describe, expect, it } from 'vitest'

import {
  sourcesDeLaMap,
  sourcesModulePlanPur,
  sourcesPlanGenere,
} from '../../../scripts/scene-isolation-rules.mts'

/** P8-15i — les motifs du garde d'isolation, éprouvés sans build. */
describe('motifs de l’isolation de la carte mère', () => {
  const sources = [
    '[project]/src/scene/generated/board-plan.fr.json',
    '[project]/src/scene/state/board/plan.ts',
    '[project]/src/scene/state/board-render/geometry.ts',
    '[project]/src/scene/state/scene-state.ts',
    '[project]/node_modules/.pnpm/three@0.185.1/node_modules/three/build/three.core.js',
  ]

  it('reconnaît le plan versionné', () => {
    expect(sourcesPlanGenere(sources)).toEqual([sources[0]])
  })

  it('reconnaît le module pur, mais pas `board-render/`', () => {
    expect(sourcesModulePlanPur(sources)).toEqual([sources[1]])
  })

  it('lit la forme réelle des chemins Turbopack (`board-render/` -> `board/`)', () => {
    const reel = 'turbopack:///[project]/src/scene/state/board-render/geometry.ts'
    expect(sourcesModulePlanPur([reel])).toEqual([])
    expect(sourcesModulePlanPur([reel.replace('/board-render/', '/board/')])).toHaveLength(1)
  })

  it('ne voit rien dans un chunk sans carte', () => {
    expect(sourcesPlanGenere([sources[3]!])).toEqual([])
    expect(sourcesModulePlanPur([sources[3]!])).toEqual([])
  })
})

/** #151 — Next 16.5 émet des maps indexées : le garde doit lire les deux formes. */
describe('lecture des sources d’une map', () => {
  const three =
    'turbopack:///[project]/node_modules/.pnpm/three@0.187.0/node_modules/three/build/three.core.js'
  const scene = 'turbopack:///[project]/src/scene/components/scene-diagnostics.tsx'

  it('lit une map plate', () => {
    expect(sourcesDeLaMap({ sources: [three, null] })).toEqual([three])
  })

  it('lit une map indexée, dont `sources` est vide (forme Turbopack de Next 16.5)', () => {
    const map = {
      sources: [],
      sections: [{ map: { sources: [scene] } }, { map: { sources: [three] } }, {}],
    }
    expect(sourcesDeLaMap(map)).toEqual([scene, three])
  })

  it('descend dans des sections imbriquées', () => {
    expect(
      sourcesDeLaMap({ sections: [{ map: { sections: [{ map: { sources: [three] } }] } }] }),
    ).toEqual([three])
  })
})
