import Head from 'next/head';
import { FC } from 'react';

import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';

import { BuyerBrandCard, IBuyerBrandCard } from './ui/BuyerBrandCard';

import s from './BrandsPage.module.scss';

const array: IBuyerBrandCard[] = [
  //   {
  //     brandImageLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
  //     brandShowcaseLink: '#',
  //     brandTitle: 'Botanica arts',
  //     id: 1
  //   },
  //   {
  //     brandImageLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
  //     brandShowcaseLink: '#',
  //     brandTitle: 'Botanica arts',
  //     id: 2
  //   },
  //   {
  //     brandImageLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
  //     brandShowcaseLink: '#',
  //     brandTitle: 'Botanica arts',
  //     id: 3
  //   },
  //   {
  //     brandImageLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
  //     brandShowcaseLink: '#',
  //     brandTitle: 'Botanica arts',
  //     id: 4
  //   },
  //   {
  //     brandImageLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
  //     brandShowcaseLink: '#',
  //     brandTitle: 'Botanica arts',
  //     id: 5
  //   },
  //   {
  //     brandImageLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
  //     brandShowcaseLink: '#',
  //     brandTitle: 'Botanica arts',
  //     id: 6
  //   }
];

export const BrandsPage: FC = () => (
  <CommonBuyerLayout>
    <Head>
      <title>Бренды</title>
    </Head>

    <h3 className={s.header}>Бренды</h3>

    {Boolean(!array.length) && (
      <p className={s.description}>Вы еще не подписаны ни на один из брендов</p>
    )}

    {Boolean(array.length) && (
      <div className={s.row}>
        {array.map((card) => (
          <BuyerBrandCard {...card} key={card.id} className={s.card} />
        ))}
      </div>
    )}
  </CommonBuyerLayout>
);
