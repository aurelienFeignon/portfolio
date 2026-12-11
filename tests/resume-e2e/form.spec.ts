import { readFile, rm, writeFile } from 'node:fs/promises'

import { type Page } from '@playwright/test'

import { FileRateLimiter } from '@/features/resume/file-rate-limiter'
import { OUTCOME_PARAM, RESUME_LIMITS, type ResumeOutcome } from '@/features/resume/request-resume'
import { MIN_FILL_MS, RENDERED_AT_FIELD } from '@/features/resume/schema'
import { getMessages } from '@/i18n/messages'
import { contactPath, resumeDownloadPath } from '@/routing/paths'

import { expect, test } from '../e2e/support/test'
import { resumeE2eCapFile } from './cap-file'

const capFile = resumeE2eCapFile()
const { contact } = getMessages('fr')
const path = contactPath('fr')
const address = 'cv@example.test'

async function submit(page: Page, email: string, outcome: ResumeOutcome) {
  await page.goto(path)
  await page.getByRole('textbox', { name: contact.emailLabel }).fill(email)
  const form = page.locator('form')
  if (outcome === 'invalid') {
    // L’adresse invalide doit atteindre le serveur malgré la validation native.
    await form.evaluate((element) => {
      element.setAttribute('novalidate', '')
    })
  }

  const renderedAt = await form.locator(`input[name="${RENDERED_AT_FIELD}"]`).inputValue()
  await expect.poll(() => Date.now() - Number(renderedAt)).toBeGreaterThanOrEqual(MIN_FILL_MS)

  const [response] = await Promise.all([
    page.waitForResponse((response) => response.request().method() === 'POST'),
    form.getByRole('button', { name: contact.submit }).click(),
  ])
  const destination = `${path}?${OUTCOME_PARAM}=${outcome}`
  expect(response.status()).toBe(303)
  expect(response.headers()['location']).toBe(destination)
  await expect(page).toHaveURL(new URL(destination, page.url()).href)
  await expect(page.getByRole('status')).toHaveText(contact.outcomes[outcome])
}

test.beforeEach(async ({ page }, testInfo) => {
  await rm(capFile, { force: true })
  // Une IP de documentation différente par scénario, les compteurs vivant dans Next.
  const host = (testInfo.line % 250) + 1
  await page.setExtraHTTPHeaders({ 'cf-connecting-ip': `192.0.2.${host}` })
})

test('accepte une demande et redirige sans JavaScript', async ({ page }) => {
  await submit(page, address, 'sent')
  expect(JSON.parse(await readFile(capFile, 'utf8')).keys.global.hits).toHaveLength(1)
})

test('signale une adresse invalide côté serveur', async ({ page }) => {
  await submit(page, 'adresse-invalide', 'invalid')
  await expect(readFile(capFile)).rejects.toMatchObject({ code: 'ENOENT' })
})

test('affiche une panne neutre lorsque le stockage du plafond est illisible', async ({ page }) => {
  await writeFile(capFile, 'état illisible')
  await submit(page, address, 'unavailable')
  expect(await readFile(capFile, 'utf8')).toBe('état illisible')
})

test('refuse la quatrième demande horaire de la même IP', async ({ page }) => {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    await submit(page, `cv-${attempt}@example.test`, 'sent')
  }
  const state = await readFile(capFile, 'utf8')
  await submit(page, address, 'limited')
  expect(await readFile(capFile, 'utf8')).toBe(state)
})

test('accepte le dernier créneau journalier et laisse le PDF accessible après la coupure', async ({
  page,
}) => {
  const limiter = new FileRateLimiter(capFile)
  const rule = RESUME_LIMITS.globalPerDay
  for (let hit = 1; hit < rule.limit; hit += 1) {
    expect((await limiter.consume('global', rule)).allowed).toBe(true)
  }
  await submit(page, address, 'sent')
  const state = await readFile(capFile, 'utf8')
  expect(JSON.parse(state).keys.global.hits).toHaveLength(rule.limit)

  await submit(page, 'autre@example.test', 'unavailable')
  expect(await readFile(capFile, 'utf8')).toBe(state)
  await expect(page.getByRole('link', { name: contact.download.label })).toHaveAttribute(
    'href',
    resumeDownloadPath('fr'),
  )
  const pdf = await page.request.get(resumeDownloadPath('fr'))
  expect(pdf.ok()).toBe(true)
  expect(pdf.headers()['content-type']).toContain('application/pdf')
})
