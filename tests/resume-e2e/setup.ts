import { rm } from 'node:fs/promises'

import refuseMailjetCredentials from '../setup/no-production-mailjet'
import { resumeE2eCapFile } from './cap-file'

export default function setup() {
  refuseMailjetCredentials()
  const capFile = resumeE2eCapFile()
  return () => rm(capFile, { force: true })
}
