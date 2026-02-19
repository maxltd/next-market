import clsx from 'clsx';
import { FC, MutableRefObject } from 'react';

import { ICartShort } from '@/fsd/entities/orders/model/cart';
import { Button } from '@/uix/components/buttons';

import s from './PopUpCard.module.scss';

interface IProps {
  cart: ICartShort | null;
  opened: boolean;
  className?: string;
  componentRef?: MutableRefObject<HTMLDivElement>;
}

export const PopUpCard: FC<IProps> = ({ cart, opened, className, componentRef }) => {
  const showcases = cart ? cart.showcases : [];
  const totalProductsSum = showcases.reduce<number>((acc, item) => acc + item.total_sum, 0);
  const deliverySum = cart ? cart.delivery_sum : 0;
  const showcaseWithoutMinSum = showcases.find((s) => s.min_order_sum > s.total_sum);

  return (
    <div className={clsx(s.card, opened && s.cardOverlay)} ref={componentRef}>
      <div className={clsx(s.wrapper, className)}>
        <h4 className={s.card__header}>Корзина</h4>

        <div className={s.minimum}>
          {(!showcases.length || !!showcaseWithoutMinSum) && (
            <h6 className={s.minimum__header}>Минимальная сумма заказа еще не достигнута</h6>
          )}

          {showcases.map((s) => (
            <div key={s.id}>
              <span>{s.shop_name}</span>

              <span>{`${s.total_sum} руб / ${s.min_order_sum} руб`}</span>
            </div>
          ))}
        </div>

        <div className={s.card__content}>
          <div>
            <span>Все продукты</span>

            <span>{totalProductsSum} руб </span>
          </div>

          <div>
            <span>Доставка</span>

            <span>{deliverySum} руб</span>
          </div>

          <div className={s.total}>
            <span>Итого</span>

            <span>{deliverySum + totalProductsSum} руб </span>
          </div>
        </div>

        <Button preset="thirdlyLink" href="/lk/buyer/cart" disabled={!showcases.length}>
          Посмотреть корзину
        </Button>
      </div>
    </div>
  );
};
