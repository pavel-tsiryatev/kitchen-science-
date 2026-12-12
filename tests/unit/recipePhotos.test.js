import { expect, test } from 'vitest';
import { ARTICLES } from '../../src/data/index.js';
import { recipePhoto } from '../../src/recipePhotos.js';

test('у каждого встроенного рецепта отдельный кадр', () => {
  const used = new Set();
  for (const article of ARTICLES.filter(a => a.ingredients)) {
    const photo = recipePhoto(article.id);
    expect(photo, article.id).toBeTruthy();
    const key = [photo.src, photo.x, photo.y].join(':');
    expect(used.has(key), article.id).toBe(false);
    used.add(key);
  }
  expect(recipePhoto('custom-1')).toBeNull();
});
