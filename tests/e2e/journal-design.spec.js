import { test, expect } from '@playwright/test';
import { open, nav } from './helpers.js';

test('обложка меняется после прочтения, схема показывает этапы замеса', async ({ page }) => {
  await open(page);
  await page.locator('.cover .btn').click();
  await page.getByRole('button', { name: 'Замес', exact: true }).click();
  await expect(page.locator('figure [aria-live]')).toContainText('пузырьки газа');
  await page.getByRole('button', { name: 'Отметить прочитанным' }).click();
  await nav(page, 'home');
  await expect(page.locator('.cover h2')).toContainText('баланс вкуса');
  await expect.poll(() => page.locator('.cover img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('узкий экран и тёмная тема — быстрые действия видны сразу', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, { theme: 'dark' });
  await expect(page.locator('.shortcuts')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.story')).toHaveCount(3);
  await page.getByRole('button', { name: 'Расчёт порций' }).click();
  await expect(page.locator('#calcBase')).toBeVisible();
});
