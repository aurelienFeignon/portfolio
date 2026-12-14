import { LOCALES } from '@/i18n/locales'
import { contactPath, resumeDownloadPath } from '@/routing/paths'

import { expect, test } from '../../support/test'

for (const locale of LOCALES) {
  test(`parcours recruteur et études de cas en ${locale}`, async ({ page }) => {
    await page.goto('/' + locale)
    const main = page.getByRole('main')
    await expect(
      main.getByText('Software Engineer — Full Stack & Applied AI', { exact: true }),
    ).toBeVisible()
    const pdf = main.locator('a[download]')
    await expect(pdf).toHaveAttribute('href', resumeDownloadPath(locale))
    const [download] = await Promise.all([page.waitForEvent('download'), pdf.click()])
    expect(download.suggestedFilename()).toBe('cv-' + locale + '.pdf')
    await expect(
      page.getByRole('banner').locator('a[href="' + contactPath(locale) + '"]:visible'),
    ).toBeVisible()
    for (const path of ['projects/augure', 'projects/dedale', 'experiences/askor']) {
      const href = '/' + locale + '/' + path
      const link = main.locator('a[href="' + href + '"]')
      await expect(link).toBeVisible()
      await link.click()
      await expect(page).toHaveURL(new URL(href, page.url()).href)
      if (path === 'experiences/askor') {
        await expect(main.getByText(/Process ·/)).toBeVisible()
        await expect(main.getByText(/Questionnaire ·/)).toBeVisible()
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
          'content',
          /2021.*ASKOR/,
        )
      }
      await page.goBack()
    }
    await page.goto('/' + locale + '/skills')
    await expect(main.locator('dl dt')).toHaveCount(4)
    await expect(main.locator('dl dd').filter({ has: page.getByRole('link') })).toHaveCount(4)
  })
}
