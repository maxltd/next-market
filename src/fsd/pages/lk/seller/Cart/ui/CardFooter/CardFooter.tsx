import Link from 'next/link';
import { FC } from 'react';

import { ICartShowcase } from '@/fsd/entities/orders/model/cart';
import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { OkayIcon } from '@/fsd/shared/assets/icons/OkayIcon';
import { formatPriceSimple } from '@/uix/utils/formatters';

import s from './CardFooter.module.scss';

interface ICardFooter {
  showcase: ICartShowcase;
}

export const CardFooter: FC<ICardFooter> = ({ showcase }) => {
  const canMakeOrder = showcase.min_order_sum <= showcase.total_sum;

  return (
    <>
      <div className={s.footer}>
        {canMakeOrder ? (
          <>
            <OkayIcon className={s.okayIcon} />

            <p className={s.minPrice}>Минимальная сумма заказа достигнута</p>

            {false && (
              <>
                <OkayIcon className={s.okayIcon} />

                <p className={s.minPrice}>10% скидка от бренда</p>
              </>
            )}
          </>
        ) : (
          <div className={s.footer}>
            <p className={s.footerText}>
              Добавьте товаров на{' '}

              <span>{formatPriceSimple(showcase.min_order_sum - showcase.total_sum)} рублей </span>,
              чтобы достичь минимальной суммы заказа
            </p>

            <Link href="/fashion" className={s.text}>
              Продолжить покупки
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>
    </>
  );
};
