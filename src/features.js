// Обложки доступны офлайн. Заголовки подбираются к конкретным статьям.
export const features = [
  { id: 'a1', image: 'bread', title: 'Почему хлеб становится воздушным?', tag: 'Выпечка' },
  { id: 'e2', image: 'tomato', title: 'Как найти баланс вкуса?', tag: 'Химия вкуса' },
  { id: 'c8', image: 'egg', title: 'Почему желток ещё жидкий, а белок уже схватился?', tag: 'Белки' },
  { id: 'i25', image: 'potato', title: 'Как запечь картошку до хруста?', tag: 'Техники' },
];

export const photoFor = id => {
  const item = features.find(f => f.id === id);
  return item ? `./images/${item.image}.webp` : null;
};
