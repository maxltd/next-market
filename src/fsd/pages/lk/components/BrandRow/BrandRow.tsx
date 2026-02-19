import Link from 'next/link';
import { FC } from 'react';

import s from './BrandRow.module.scss';

export interface IBrandRowItem {
  name: string;
  isActive?: boolean;
  href?: string;
}

interface IProps {
  items: IBrandRowItem[];
}

export const BrandRow: FC<IProps> = ({ items }) => (
  <div className={s.row}>
    {items.map((item) => (
      <Link key={item.name} href={item.href || '#'} className={item.isActive ? s.active : s.item}>
        {item.name}
      </Link>
    ))}
  </div>
);
