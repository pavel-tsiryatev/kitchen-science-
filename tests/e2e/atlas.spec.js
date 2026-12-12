import { test, expect } from '@playwright/test';
import { open, nav } from './helpers.js';

test('атлас открывает статьи и запоминает выбранную схему при возврате', async ({ page }) => {
  await open(page);
  await nav(page, 'tools');
  await page.getByRole('button', { name: /Атлас процессов/ }).click();
  await expect(page.locator('.nav-item.active')).toHaveAttribute('data-tab', 'tools');
  await page.getByRole('button', { name: 'Следующая схема' }).click();
  await page.getByRole('button', { name: 'Тёмный' }).click();
  await expect(page.locator('.process p')).toContainText('горчинка');
  await page.locator('.row').first().click();
  await expect(page.locator('.process')).toHaveCount(2);
  await page.getByRole('button', { name: 'Корочка' }).click();
  await expect(page.locator('[data-process=maillard] p')).toContainText('меланоидины');
  await expect(page.locator('[data-process=caramel] p')).toContainText('Сахар растворился');
  await page.goBack();
  await expect(page.locator('.process')).toHaveAttribute('data-process', 'caramel');
});

test('на узком экране каждая схема и все этапы доступны без горизонтальной прокрутки', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await open(page, { theme:'dark', fontScale:1.4 });
  await page.locator('.row', { hasText:'Атлас процессов' }).click();
  const select = page.getByRole('combobox', { name:'Научная схема' });
  const count = await select.locator('option').count();
  expect(count).toBeGreaterThanOrEqual(16);
  for (let i = 0; i < count; i++) {
    await select.selectOption(String(i));
    await expect(page.locator('figure svg')).toBeVisible();
    await expect(page.locator('.row').first()).toBeVisible();
    for (const stage of await page.locator('.stages button').all()) {
      await stage.click();
      await expect(stage).toHaveAttribute('aria-pressed','true');
      await expect(page.locator('figure p')).not.toBeEmpty();
    }
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await page.getByRole('button', { name: 'Следующая схема' }).click();
  await expect(select).toHaveValue('0');
});
