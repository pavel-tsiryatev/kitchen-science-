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

test('поиск продуктов не сбрасывает выбранные ингредиенты', async ({ page }) => {
  await open(page);
  await page.locator('.shortcuts button').first().click();
  const search = page.getByRole('searchbox', { name: 'Найти продукт' });
  await search.fill('КАРТОФ');
  await page.getByRole('button', { name: 'Картофель', exact: true }).click();
  await search.fill('несуществующий продукт');
  await expect(page.getByText('Такого продукта нет в списке.')).toBeVisible();
  await page.getByText('Сбросить поиск').click();
  await expect(page.locator('.chips .active')).toHaveText('Картофель');
});

test('переход к дню недели и прогресс покупок', async ({ page }) => {
  await open(page);
  await page.getByText('Меню на неделю', { exact: true }).click();
  await page.locator('.week button').last().click();
  await expect(page.locator('#day-sun')).toBeFocused();
  await page.locator('.cart-btn').click();
  await page.locator('.shop-add input').fill('Молоко');
  await page.locator('.shop-add button').click();
  await expect(page.locator('.shop-progress')).toHaveJSProperty('value', 0);
  await page.locator('.shop-list input').check();
  await expect(page.locator('.shop-progress')).toHaveJSProperty('value', 1);
});

test('на узком экране видны все пять разделов лаборатории', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await open(page, { theme: 'dark', fontScale: 1.4 });
  await nav(page, 'tools');
  await expect(page.locator('.lab-switch .pill')).toHaveCount(5);
  for (const item of await page.locator('.lab-switch .pill').all()) {
    await expect(item).toBeInViewport({ ratio: 1 });
  }
});

test('обложка рецепта загружается и раскрывается без сети', async ({ page, context }) => {
  await open(page);
  await nav(page, 'catalog');
  await page.fill('#catSearchInput', 'жареная картошка');
  const first = page.locator('.card-clickable').first();
  await expect.poll(() => first.locator('.dish-art img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await first.click();
  const cover = page.locator('.art-head .dish-art');
  await expect.poll(() => cover.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await context.setOffline(true);
  await cover.click();
  await expect(cover).toHaveAttribute('aria-expanded', 'true');
  await cover.click();
  await expect(cover).toHaveAttribute('aria-expanded', 'false');
});
