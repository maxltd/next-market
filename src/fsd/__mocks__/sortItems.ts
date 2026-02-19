export const sortItems: ISortedItems[] = [
  { name: 'Избранные' },
  { name: 'Популярные' },
  { name: 'Добавлены недавно' },
  { name: 'Добавлены давно' }
];

export interface ISortedItems {
  name: string;
}
