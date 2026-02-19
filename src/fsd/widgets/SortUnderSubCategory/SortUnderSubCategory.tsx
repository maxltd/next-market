import Link from 'next/link';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import s from './SortUnderSubCategory.module.scss';

export const SortUnderSubCategory: FC = () => (
  <nav className={s.nav}>
    <Title type="h3">Категории</Title>

    <div className={s.back}>
      <Link href="/suppliers/">
        <ArrowRightIcon />

        <span>Все категории </span>
      </Link>
    </div>

    <div className={s.back}>
      <Link href="/suppliers/">
        <ArrowRightIcon />

        <span>Выбранная подкатегория</span>
      </Link>
    </div>

    <Title className={s.bold} type="h5">
      *Выбранная подкатегория
    </Title>

    <div className={s.item}>
      <Link href="">*Подкатегория [2]</Link>
    </div>

    <div className={s.item}>
      <Link href="">*Подкатегория [2]</Link>
    </div>

    <div className={s.item}>
      <Link href="">*Подкатегория [2]</Link>
    </div>

    <div className={s.item}>
      <Link href="">*Подкатегория [2]</Link>
    </div>

    <div className={s.item}>
      <Link href="">*Подкатегория [2]</Link>
    </div>
  </nav>
);
