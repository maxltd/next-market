import dayjs from 'dayjs';
import { FC } from 'react';

import { IOrderBuyerListItem } from '@/fsd/entities/orders/model/order';
import { StatusesOrderBrand } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons/Button';

import s from './OrdersMobileCard.module.scss';

interface IProps {
  order: IOrderBuyerListItem;
}

export const OrdersMobileCard: FC<IProps> = ({ order }) => {
  return (
    <div className={s.card}>
      <div className={s.item}>
        <h3>Заказ</h3>

        <p>{order.number}</p>
      </div>

      <div className={s.item}>
        <h3>Статус</h3>

        <StatusesOrderBrand status={order.status} />
      </div>

      <div className={s.item}>
        <h3>Бренд</h3>

        <p className={s.brand}>{order.showcases.map((s) => s.shop_name).join(', ')}</p>
      </div>

      <div className={s.item}>
        <h3>Кол-во</h3>

        <p>{order.products_count}</p>
      </div>

      <div className={s.item}>
        <h3>Дата</h3>

        <p>{dayjs(order.created_at).format('DD-MM-YYYY')}</p>
      </div>

      <div className={s.item}>
        <h3>Расположение</h3>

        <p>Маркетплейс</p>
      </div>

      <Button preset="secondary" onClick={() => {}} disabled>
        счет фактура
      </Button>
    </div>
  );
};
