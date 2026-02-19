import Link from 'next/link';
import { FC } from 'react';

import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';

import { ProductCard } from '../../ProductCard/ProductCard';
import { ProductInformation } from '../../ProductInformation/ProductInformation';

import s from './InfoProductSection.module.scss';

export const InfoProductSection: FC = () => (
  <section className={s.section}>
    <div className={s.wrapper}>
      <div className={s.navigation}>
        <div className={s.linkWrapper}>
          <Link href={''}>Главная</Link>

          <ArrowRightIcon />
        </div>

        <div className={s.linkWrapper}>
          <Link href={''}>Название категории</Link>

          <ArrowRightIcon />
        </div>

        <div className={s.linkWrapper}>
          <Link href={''}> Название подкатегории</Link>

          <ArrowRightIcon />
        </div>

        <div className={s.linkWrapper}>
          <Link href={''}>Название подкатегории</Link>

          <ArrowRightIcon />
        </div>

        <p>Название товара</p>
      </div>

      <div className={s.wrapperimage}>
        <div className={s.image} />

        <ProductCard />
      </div>

      <ProductInformation product={{} as ProductPublicClass} showcase={{} as IShowcasePublic} />
    </div>
  </section>
);
