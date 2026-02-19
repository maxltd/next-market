import Image from 'next/image';
import { FC } from 'react';

import s from './Product.module.scss';

export const Product: FC = () => (
  <div className={s.item}>
    <Image
      className={s.image}
      src={'/assets/images/example-cetagory.png'}
      alt="category-image"
      width={40}
      height={40}
    />

    <div>
      <p className={s.itemHead}>Духи №16 - Шафран и Амбра </p>

      <p className={s.itemSubHead}>Артикул: #327255791981</p>
    </div>
  </div>
);
