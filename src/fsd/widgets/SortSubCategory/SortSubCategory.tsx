import Link from 'next/link';
import { FC } from 'react';

import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './SortSubCategory.module.scss';

export const SortSubCategory: FC = () => (
  <nav className={s.nav}>
    <Title type="h3">Категории</Title>

    <div className={s.back}>
      <ArrowRightIcon className={s.icon} />

      <Link href="/suppliers/">
        <span>Все категории </span>
      </Link>
    </div>

    <Title type="h5">*Выбранная категория</Title>

    <div className={s.item}>
      <Link href="">
        <span>*Подкатегория</span>
      </Link>
    </div>

    <div className={s.item}>
      <Link href="">
        <span>*Подкатегория</span>
      </Link>
    </div>

    <div className={s.item}>
      <Link href="">
        <span>*Подкатегория</span>
      </Link>
    </div>

    <div className={s.item}>
      <Link href="">
        <span>*Подкатегория</span>
      </Link>
    </div>

    <div className={s.item}>
      <Link href="">
        <span>*Подкатегория</span>
      </Link>
    </div>
  </nav>
);
