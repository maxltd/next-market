import { FC } from 'react';
import { ChevronLeftIcon } from '../../assets/icons/ChevronLeftIcon';

import { SetPaginationCountButton } from '../SetPaginationCountButton';
import s from './MobilePagination.module.scss';

export const MobilePagination: FC = () => (
  <div className={s.box}>
    <div className={s.pagination}>
      <ChevronLeftIcon className={s.icon} />
      1

      <ChevronLeftIcon className={s.icon2} />
    </div>

    <SetPaginationCountButton className={s.setPaginationCountButton} />
  </div>
);
