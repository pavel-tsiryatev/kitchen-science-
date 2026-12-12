// В каждом файле 4 × 4 кадра в порядке чтения. Адресуем по постоянному
// идентификатору статьи, чтобы сортировка и фильтры не меняли иллюстрацию.
const sheets = import.meta.glob('./photos/*.webp', { eager: true, import: 'default' });
const preserves = ['k1', 'k2', 'k3', 'k4', 'k6', 'k7', 'k8', 'k9', 'k10'];
const ids = [...Array.from({ length: 156 }, (_, i) => 'i' + (i + 1)), ...preserves];
const index = new Map(ids.map((id, i) => [id, {
  src: sheets[`./photos/${1 + Math.floor(i / 16)}.webp`],
  x: i % 4, y: Math.floor(i / 4) % 4,
}]));

export function recipePhoto(id) {
  const tile = index.get(id);
  return tile?.src ? tile : null;
}
