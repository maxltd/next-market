import { StatusDiscount } from '@/fsd/shared/ui/Status';
import { FC } from 'react';

import s from './MobileCustomerCard.module.scss';

interface IProps {
  name: string;
  discount: number;
  minOrderPrice: number;
  clientGroups: 'Существующие розничные продавцы' | '';
  status: 'active' | 'stop' | 'nonActive';
}

export const MobileCustomerCard: FC<IProps> = ({
  name,
  discount,
  minOrderPrice,
  clientGroups,
  status
}) => {
  return (
    <div className={s.card}>
      <div className={s.item}>
        <h6>Название</h6>

        <p>{name}</p>
      </div>

      <div className={s.item}>
        <h6>Скидка</h6>

        <p>{discount}</p>
      </div>

      <div className={s.item}>
        <h6>Минимальная стоимость заказа</h6>

        <p>{minOrderPrice}</p>
      </div>

      <div className={s.item}>
        <h6>Группы клиентов</h6>

        <p>{clientGroups}</p>
      </div>

      <div className={s.item}>
        <h6>Статус</h6>

        <StatusDiscount className={s.status} status={status} />
      </div>
    </div>
  );
};
