import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { ArchiveIcon } from '@/fsd/shared/assets/icons/ArchiveIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';

import s from './CardUnautorized2Big.module.scss';

interface IProps {
  price?: number;
  product?: string;
  imageUrl?: string;
  className?: string;
}

export const CardUnautorized2Big: FC<IProps> = ({ className, product, imageUrl, price }) => (
  <div className={`${s.productCard} ${className || ''}`}>
    <Link href="#">
      <Image
        className={s.image}
        alt="product-card-image"
        width={320}
        height={320}
        src={imageUrl || 'https://the-mono.quantimo.ru/assets/images/stub.png'}
      />
    </Link>

    <p className={s.product}>{product || 'НАЗВАНИЕ ТОВАРА'}</p>

    <p className={s.price}>{price || 'Стоимость руб'}</p>

    <Text className={s.msrp}>
      <ArchiveIcon />
      Кол-во в коробке (не у всех категорий)
    </Text>

    <Text className={s.recomend}>Рекомендуемая производителем розничная цена:</Text>

    <Text className={s.badgeText}>{price || 'Х'} руб</Text>

    <p className={s.fastbuy}>Быстрая покупка</p>

    <HeartOutlineIcon className={s.icon} />
  </div>
);
