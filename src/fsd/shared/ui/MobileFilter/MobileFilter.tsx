import { FC } from 'react';

import { FilterIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/FilterIcon';

import s from './MobileFilter.module.scss';

interface IProps {
  className?: string;
  onClick?: () => void;
}

export const MobileFilter: FC<IProps> = ({ className = '', onClick }) => (
  <section className={`${s.filter} ${className}`} onClick={onClick}>
    <div className={s.item}>
      <FilterIcon />

      <p>Фильтры и сортировка</p>
    </div>
  </section>
);
