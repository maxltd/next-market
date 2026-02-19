import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';

import s from './MobileItem.module.scss';

interface Iprops {
  name: string;
  discount: string;
  minimalAmount: string;
  type: string;
  clientGroups: string;
  statusText: string;
  status: TStatusBar;
}

export const MobileItem: FC<Iprops> = ({
  name,
  discount,
  minimalAmount,
  type,
  clientGroups,
  statusText,
  status
}) => {
  return (
    <div className={s.table}>
      <div className={s.row}>
        <h5>{name}</h5>

        <Checkbox size="sm" />
      </div>

      <div className={s.row}>
        <h5>Скидка</h5>

        <p>{discount}</p>
      </div>

      <div className={s.row}>
        <h5>Минимальное кол-во</h5>

        <p>{minimalAmount}</p>
      </div>

      <div className={s.row}>
        <h5>Тип</h5>

        <p>{type}</p>
      </div>

      <div className={s.row}>
        <h5>Группы клиентов</h5>

        <p>{clientGroups}</p>
      </div>

      <div className={s.column}>
        <div className={s.row}>
          <h5>Статус</h5>

          <StatusBar text={statusText} status={status} />
        </div>

        <Button className="uix-x-button-secondary uix-x-button-size-m">Изменить скидку</Button>
      </div>
    </div>
  );
};
