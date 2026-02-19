import { FC } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { StatusBills } from '@/fsd/shared/ui/Status';

import s from './MobileItem.module.scss';

interface Iprops {
  email: string;
  date: string;
  status: EOrderStatus;
}

export const MobileItem: FC<Iprops> = ({ email, date, status }) => {
  return (
    <div className={s.table}>
      <div className={s.row}>
        <p className={s.date}>{date}</p>

        <StatusBills status={status} />
      </div>

      <div className={s.column}>
        <h5>E-mail</h5>

        <p>{email}</p>
      </div>
    </div>
  );
};
