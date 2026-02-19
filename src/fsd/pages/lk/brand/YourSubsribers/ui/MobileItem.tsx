import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { Button } from '@/uix/components/buttons';

import s from './MobileItem.module.scss';

interface Iprops {
  buyerName: string;
  buyerEmail: string;
  showcase: string;
  amountOfOrders: string;
  subscribedData: string;
}

export const MobileItem: FC<Iprops> = ({
  buyerName,
  buyerEmail,
  showcase,
  amountOfOrders,
  subscribedData
}) => (
  <div className={s.table}>
    <div className={s.row}>
      <div>
        <h5>{buyerName}</h5>

        <p className={s.email}>{buyerEmail}</p>
      </div>

      <Checkbox size="sm" />
    </div>

    <div className={s.row}>
      <h5>Витрина</h5>

      <p>{showcase}</p>
    </div>

    <div className={s.row}>
      <h5>Сумма заказов</h5>

      <p>{amountOfOrders}</p>
    </div>

    <div className={s.row}>
      <h5>Подписался</h5>

      <p>{subscribedData}</p>
    </div>

    <div className={s.column}>
      <Button className="uix-x-button-secondary uix-x-button-size-m">Отправить сообщение</Button>
    </div>
  </div>
);
