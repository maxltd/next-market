import Link from 'next/link';
import { FC } from 'react';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { CardUnautorized1Favorite } from '@/fsd/widgets/ProductCards';

import s from './SectionOfRecently.module.scss';

export const SectionOfRecently: FC = () => (
  <div className={s.wrapper}>
    <h3 className={s.title}>Недавно просмотренные товары</h3>

    <Link href="/suppliers" className={s.subtitle}>
      Смотреть все товары <ChevronLeftIcon className={s.icon} />
    </Link>

    <div className={s.sales}>
      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />
    </div>

    <div className={s.desktop}>
      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />
    </div>

    <div className={s.mobile}>
      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />

      <CardUnautorized1Favorite className={s.card} />
    </div>
  </div>
);
