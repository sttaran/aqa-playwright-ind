

import { test, expect } from '@playwright/test';

test.only('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('gasddasdas');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('hello');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.locator('html').click();
  await page.getByRole('listitem').filter({ hasText: 'buy milk' }).getByLabel('Toggle Todo').check();
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('listitem').filter({ hasText: 'gasddasdas' }).getByLabel('Toggle Todo').check();
  await page.getByRole('button', { name: 'Delete' }).click();
});