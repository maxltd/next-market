import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { StarBarIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/StarBarIcon';
import { BoxIcon } from '@/fsd/shared/assets/icons/BoxIcon';
import { KeyIcon } from '@/fsd/shared/assets/icons/KeyIcon';
import { MoneyBagIcon } from '@/fsd/shared/assets/icons/MoneyBagIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './BrandCard.module.scss';

interface IProps {
  title?: string | null;
  rating?: string;
  href?: string;
  image?: string | null;
  minOrderSum?: number | null;
  productsCount?: number | null;
  isBlured?: boolean;
  isBluredLight?: boolean;
  onlyTitleMode?: boolean;
  className?: string;
}

export const BrandCard: FC<IProps> = ({
  className,
  title,
  rating,
  href,
  image,
  minOrderSum,
  productsCount,
  isBlured,
  isBluredLight,
  onlyTitleMode
}) => (
  <section
    className={`${s.brandСard} ${isBlured ? s.blured : ''} ${isBluredLight ? s.bluredLight : ''} ${
      onlyTitleMode ? s.onlyTitle : ''
    } ${className || ''}`}
  >
    <Link href={href || ''} className={s.linkGlobalOuter} />

    <Link href={href || ''} className={s.imageOuter}>
      <span>
        <Image
          className={s.image}
          src={image || '/assets/images/stub.png'}
          alt={title || ''}
          width={302}
          height={302}
        />
      </span>
    </Link>

    <Link className={s.title} href={href || ''}>
      {title}
    </Link>

    {!onlyTitleMode && (
      <>
        {!!rating && (
          <div className={s.rating}>
            <StarBarIcon />

            <Title type="h7" className={s.value}>
              {rating}
            </Title>
          </div>
        )}

        <div className={s.badge}>
          <KeyIcon />

          <p>Популярный поставщик</p>
        </div>

        <div className={s.badge}>
          <BoxIcon />

          <p>
            Минимальная сумма заказа:{' '}

            {new Intl.NumberFormat('ru-RU', {
              style: 'currency',
              currency: 'RUB',
              maximumFractionDigits: 0
            }).format(minOrderSum || 0)}
          </p>
        </div>

        <div className={s.badge}>
          <MoneyBagIcon />

          <p>Количество опубликованных товаров: {productsCount}</p>
        </div>
      </>
    )}
  </section>
);
