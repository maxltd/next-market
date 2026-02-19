import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';

import s from './MobileItem.module.scss';

interface Iprops {
  name: string;
  clients: string;
  dataCreate: string;
}

export const MobileItem: FC<Iprops> = ({ name, clients, dataCreate }) => (
  <div className={s.table}>
    <div className={s.row}>
      <h5>{name}</h5>

      <Checkbox size="sm" />
    </div>

    <div className={s.row}>
      <h5>Клиенты</h5>

      <p>{clients}</p>
    </div>

    <div className={s.row}>
      <h5>Добавлен в</h5>

      <p>{dataCreate}</p>
    </div>
  </div>
);
