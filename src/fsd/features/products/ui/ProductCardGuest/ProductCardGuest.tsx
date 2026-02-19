import clsx from 'clsx';
import Image from 'next/image';
import { FC } from 'react';

import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { KeyIcon } from '@/fsd/shared/assets/icons/KeyIcon';
import { MyBagIcon } from '@/fsd/shared/assets/icons/MyBagIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';

import s from './ProductCardGuest.module.scss';

interface IProps {
  product: ProductPublicClass;
  className?: string;
  onClick?: () => void;
}

export const ProductCardGuest: FC<IProps> = ({ product, className, onClick }) => {
  return (
    <div className={clsx(s.product_card, className)}>
      <div onClick={onClick} className={s.imageOuter}>
        <Image
          src={product.getMainPhotoUrl()}
          className={s.image}
          alt=""
          width={237}
          height={237}
        />
      </div>

      <div className={s.product_card__title}>{product.getShowcaseName()}</div>

      <div className={s.product_card__rating__value}>{product.title}</div>

      <Text style="p5" className={s.product_card__msrp}>
        <MyBagIcon />

        {`MSRP: ${product.getRetailPrice(true)} руб`}
      </Text>

      <div className={s.product_card__badge}>
        <KeyIcon />

        <Text style="p5" className={s.product_card__badge_text}>
          Зарегистрируйтесь для просмотра оптовых цен
        </Text>
      </div>
    </div>
  );
};
