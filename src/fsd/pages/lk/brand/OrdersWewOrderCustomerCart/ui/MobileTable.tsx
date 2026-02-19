import Image from 'next/image';
import { FC } from 'react';

import { Counter } from '@/fsd/shared/ui/Counter';

import { TrashIcon } from '@/fsd/shared/assets/icons/TrashIcon';
import s from './MobileTable.module.scss';

export const MobileTable: FC = () => (
  <div className={s.tableMobile}>
    <div className={s.item}>
      <div className={s.rowMobile}>
        <Image
          src={'/assets/images/temp-img-brand-4.png'}
          width={40}
          height={40}
          alt="product image"
        />

        <div>
          <h4>Духи №16 - Шафран и Амбра </h4>

          <p>Артикул: #327255791981</p>
        </div>

        <TrashIcon />
      </div>

      <Counter
        classNameMinusIcon={s.classNameMinusIcon}
        classNamePlusIcon={s.classNamePlusIcon}
        className={s.counter}
      />

      <div className={s.rowMobile}>
        <p>Сумма, руб</p>

        <p className={s.sum}>10000</p>
      </div>
    </div>

    <div className={s.rowMobile}>
      <p>Итого:</p>

      <p className={s.sum}>10000</p>
    </div>
  </div>
);
