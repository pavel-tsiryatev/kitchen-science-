import { test, expect } from '@playwright/test';
import { open, nav } from './helpers.js';

test('семь опытов, сравнение и сброс на узком экране', async ({page}) => {
  await page.setViewportSize({width:320,height:780});
  await open(page,{ theme:'dark',fontScale:1.4 });
  await nav(page,'tools');
  await page.getByRole('button',{name:/Симуляторы/}).click();
  const select=page.getByRole('combobox');
  await expect(select.locator('option')).toHaveCount(7);
  for(let i=0;i<7;i++) {
    await select.selectOption({index:i});
    const slider=page.getByRole('slider').first();
    const start=await slider.inputValue();
    const result=page.locator('.experiment strong');
    const before=await result.textContent();
    await page.getByText('Зафиксировать опыт').click();
    await slider.press(i===6?'End':'Home');
    if(i===5)await page.getByRole('slider').nth(1).press('Home');
    await expect(result).not.toHaveText(before);
    await expect(page.locator('figure polyline')).toHaveCount(2);
    await expect(page.locator('aside').first()).toContainText(before);
    expect(await page.evaluate(()=>document.body.scrollWidth)).toBeLessThanOrEqual(320);
    await page.getByText('Сбросить',{exact:true}).click();
    await expect(slider).toHaveValue(start);
    await expect(page.locator('figure polyline')).toHaveCount(1);
  }
});

test('возврат из статьи сохраняет настройки и контрольный опыт', async ({page}) => {
  await open(page);
  await page.getByText('Симуляторы',{exact:true}).click();
  await page.getByRole('combobox').selectOption({index:4});
  await page.getByText('Зафиксировать опыт').click();
  await page.getByRole('slider',{name:'Масло'}).press('Home');
  await page.getByText('Статья и источники →').click();
  await expect(page.locator('.art-head h2')).toContainText('Эмульсии');
  await page.goBack();
  await expect(page.locator('.experiment strong')).toContainText('0 %');
  await expect(page.locator('aside').first()).toContainText('60 %');
});
