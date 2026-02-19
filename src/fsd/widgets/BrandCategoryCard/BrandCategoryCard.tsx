import Image from 'next/image';
import { FC } from 'react';

import s from './BrandCategoryCard.module.scss';

export interface IBrandCategoryItem {
  svgPath: string;
  title: string;
}

interface IProps {
  item: IBrandCategoryItem;
}

export const BrandCategoryCard: FC<IProps> = ({ item }) => (
  <div className={s.card}>
    <div className={s.square}>
      <Image alt={item.title} src={item.svgPath} width={40} height={40} />
    </div>

    <div className={s.title}>{item.title}</div>
  </div>
);
