import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CardUnautorized1Favorite } from '@/fsd/widgets/ProductCards';

import s from './SimilarProducts.module.scss';

export const SimilarProducts: FC = () => (
  <section className={s.section}>
    <div className={s.wrapper}>
      <Title className={s.header} type="h3">
        Похожие товары
      </Title>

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
  </section>
);
