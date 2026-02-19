import { FC } from 'react';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownSortBy.module.scss';

export const MobileFilterDropdownSortBy: FC = () => {
  return (
    <MobileFilterDropdown filterName="Сортировать по">
      <p className={s.item}>Новые</p>

      <p className={s.item}>Бестселлеры</p>

      <p className={s.item}>Кол-во (по возрастанию)</p>

      <p className={s.item}>Кол-во (по убыванию)</p>

      <p className={s.item}>Цена (по возрастанию)</p>

      <p className={s.item}>Цена (по убыванию)</p>

      <p className={s.item}>Рекомендуемая розничная цена(по возрастанию)</p>

      <p className={s.item}>Рекомендуемая розничная цена (по убыванию)</p>
    </MobileFilterDropdown>
  );
};
