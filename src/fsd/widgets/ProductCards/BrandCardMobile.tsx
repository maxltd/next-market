import Image from 'next/image';
import { FC } from 'react';

import { StarBarIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/StarBarIcon';
import { BoxSeamIcon } from '@/fsd/shared/assets/icons/BoxSeamIcon';
import { LockSquareRoundedIcon } from '@/fsd/shared/assets/icons/LockSquareRoundedIcon';
import { MoneyBagIcon } from '@/fsd/shared/assets/icons/MoneyBagIcon';

import s from './BrandCardMobile.module.scss';

interface IBrandCard2 {
  imagePath: string;
  brandName: string;
  minPrice: string;
  publishedProducts: number;
}

export const BrandCardMobile: FC<IBrandCard2> = ({
  imagePath,
  brandName,
  minPrice,
  publishedProducts
}) => {
  return (
    <div className={s.card}>
      <div className={s.images}>
        <Image
          className={s.img}
          src={imagePath || '/assets/images/stub.png'}
          alt=""
          width={164}
          height={164}
        />

        <div className={s.imgs}>
          <Image src={'/assets/images/stub.png'} alt="" width={80} height={80} />

          <Image src={'/assets/images/stub.png'} alt="" width={80} height={80} />
        </div>
      </div>

      <h3>{brandName}</h3>

      <div className={s.rating}>
        <StarBarIcon />

        <span>4.9</span>
      </div>

      <div className={s.item}>
        <LockSquareRoundedIcon className={s.icon} />

        <span>Популярный поставщик</span>
      </div>

      <div className={s.item}>
        <BoxSeamIcon />

        <span>Минимальная сумма заказа:{minPrice} ₽</span>
      </div>

      <div className={s.item}>
        <MoneyBagIcon />

        <span>Количество опубликованных товаров: {publishedProducts}</span>
      </div>
    </div>
  );
};
