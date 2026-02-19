import Image from 'next/image';
import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './AuthorizedCardFirst.module.scss';

export interface IProductAuthCardFirst {
  imageProductLink: string;
  brandName: string;
  productName: string;
  maxPrice: number;
  minPrice: number;
  id: number;
  retailPrice: number;
  count?: string;
  subtitle?: string;
  onClick?: () => void;
}

export const AuthorizedCardFirst: FC<IProductAuthCardFirst> = ({
  imageProductLink,
  brandName,
  productName,
  maxPrice,
  count,
  subtitle,
  retailPrice,
  minPrice,
  onClick
}) => (
  <div className={s.card}>
    <Image
      className={s.img}
      onClick={onClick}
      src={imageProductLink}
      alt={productName}
      width={220}
      height={220}
    />

    <Image
      className={s.image}
      src="/assets/images/span.button-favorite.png"
      width={40}
      height={40}
      alt=""
    />

    <div className={s.content}>
      <Text style="p5" className={s.brandName}>
        {brandName}
      </Text>

      <Title type="h7" className={s.productName}>
        {productName}
      </Title>

      <Title type="h5" className={s.price}>
        {`${minPrice} руб - ${maxPrice} руб`}
      </Title>

      <Text style="p5" className={s.subtitle}>
        {`${subtitle} `}

        <span>{count}</span>
      </Text>

      <Text style="p5" className={s.retail}>
        Рекомендуемая производителем розничная цена: {retailPrice} RUB
      </Text>

      <p className={s.btn}>Быстрая покупка</p>
    </div>
  </div>
);
