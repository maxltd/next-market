import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CardUnautorized1Favorite } from '@/fsd/widgets/ProductCards';
import { Button } from '@/uix/components/buttons';

import s from './RecentlyViewedProducts.module.scss';

export const RecentlyViewedProducts: FC = () => (
  <section className={s.sectionSubscribe}>
    <div className={s.wrapper}>
      <div className={s.wrapperHeader}>
        <Title className={s.header} type="h3">
          Недавно просмотренные товары
        </Title>

        <div className={s.allProducts}>
          <Link href="/suppliers">Смотреть все товары</Link>

          <ArrowRightIcon />
        </div>
      </div>

      <div className={s.sales}>
        <div className={s.logoSection}>
          <Image
            className={s.logo}
            src="/assets/images/stub.png"
            alt="soups-and-kitchen-image"
            width={112}
            height={112}
          />

          <Title className={s.headerLogo} type="h4">
            Супы и домашние истории
          </Title>

          <Button preset="thirdly">Подписаться</Button>

          <Button preset="secondaryLink" href="/suppliers">
            смотреть все продукты
          </Button>
        </div>

        <div className={s.desktop}>
          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />
        </div>

        <div className={s.mobile}>
          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />
        </div>
      </div>
    </div>
  </section>
);
