import { tmpdir } from 'node:os'
import { join } from 'node:path'

export function resumeE2eCapFile(): string {
  const id = process.env.RESUME_E2E_RUN_ID ?? ''
  if (!/^[a-f0-9-]{36}$/.test(id)) throw new Error('Identifiant du banc CV invalide')
  return join(tmpdir(), `portfolio-resume-e2e-${id}.json`)
}
