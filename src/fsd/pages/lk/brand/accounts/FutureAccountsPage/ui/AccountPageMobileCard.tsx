import { FC } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { StatusBills } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons';

import s from './AccountPageMobileCard.module.scss';

interface IProps {
  orderNumber: string;
  status: EOrderStatus;
  scoreNumber: string;
  price: number;
}

export const AccountPageMobileCard: FC<IProps> = ({ orderNumber, status, scoreNumber, price }) => {
  return (
    <div className={s.card}>
      <div className={s.row}>
        <div className={s.item}>
          <h3>Номер заказа</h3>

          <p>{orderNumber}</p>
        </div>

        <div className={s.item}>
          <StatusBills status={status} />
        </div>

        <div className={s.item}>
          <h3>Номер счета</h3>

          <p>{scoreNumber}</p>
        </div>

        <div className={s.item}>
          <h3>Сумма, руб</h3>

          <p>{price}</p>
        </div>
      </div>

      <Button preset="secondary">Скачать</Button>
    </div>
  );
};
