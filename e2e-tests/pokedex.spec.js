const { test, expect } = require('@playwright/test')

test('front page can be opened', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('ivysaur')).toBeVisible()
  await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
})

test('clicking ivysaur shows its abilities', async ({ page }) => {
  await page.goto('/')
  await page.getByText('ivysaur').click()
  await expect(page.getByText('chlorophyll')).toBeVisible()
})

test('a pokemon page can be opened directly and refreshed', async ({ page }) => {
  const response = await page.goto('/pokemon/ivysaur')
  expect(response.status()).toBe(200)
  await expect(page.getByText('chlorophyll')).toBeVisible()

  await page.reload()
  await expect(page.getByText('chlorophyll')).toBeVisible()
})
