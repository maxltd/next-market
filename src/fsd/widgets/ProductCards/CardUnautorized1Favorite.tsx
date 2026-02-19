import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { ArchiveIcon } from '@/fsd/shared/assets/icons/ArchiveIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { ButtonFavorite } from '@/fsd/shared/ui/ButtonFavorite';
import { Button } from '@/uix/components/buttons';

import s from './CardUnautorized1Favorite.module.scss';

interface IProps {
  price?: number;
  product?: string;
  imageUrl?: string;
  className?: string;
}

export const CardUnautorized1Favorite: FC<IProps> = ({ className, price, product, imageUrl }) => (
  <div className={`${s.productCard} ${className || ''}`}>
    <Link href="#">
      <Image
        className={s.image}
        alt="product-card-image"
        width={249}
        height={249}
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

    <Button preset="thirdly" className={s.fastbuy}>Быстрая покупка</Button>

    <ButtonFavorite className={s.buttonFavorite} />
  </div>
);
