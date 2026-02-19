import { FC } from 'react';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownType.module.scss';

export const MobileFilterDropdownType: FC = () => {
  return (
    <MobileFilterDropdown filterName="Тип">
      <p className={s.item}>Избранные</p>

      <p className={s.item}>Популярные</p>

      <p className={s.item}>Добавлены недавно</p>

      <p className={s.item}>Добавлены давно</p>
    </MobileFilterDropdown>
  );
};
