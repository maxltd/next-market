import { ReactElement } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  checkbox: ReactElement;
  name: string;
  discount: string;
  minimalAmount: string;
  type: string;
  clientGroups: string;
  status: {
    text: string;
    status: TStatusBar;
    button: ReactElement;
  };
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     checkbox: <CheckboxNew />,
  //     name: 'Название 1',
  //     discount: '10%',
  //     minimalAmount: 'От 27 штук',
  //     type: 'Все товары',
  //     clientGroups: 'Последователи',
  //     status: {
  //       text: 'Неактивна',
  //       status: 'awaitPayment',
  //       button: <Button />
  //     }
  //   },
  //   {
  //     id: 2,
  //     checkbox: <CheckboxNew />,
  //     name: 'Название 1',
  //     discount: '10%',
  //     minimalAmount: 'От 27 штук',
  //     type: 'Все товары',
  //     clientGroups: 'Последователи',
  //     status: {
  //       text: 'Неактивна',
  //       status: 'awaitPayment',
  //       button: <Button />
  //     }
  //   }
];

export const columns = [
  {
    header: <Checkbox size="sm" />,
    accessorKey: 'checkbox',
    cell: (item: any) => <div>{item.getValue()}</div>
  },

  {
    header: <p>Название</p>,
    accessorKey: 'name',
    cell: (item: any) => <p className={s.name}>{item.getValue()}</p>
  },
  {
    header: <p>Скидка</p>,
    accessorKey: 'discount'
  },
  {
    header: <p>Минимальное количество</p>,
    accessorKey: 'minimalAmount'
  },
  {
    header: <p>Тип</p>,
    accessorKey: 'type'
  },
  {
    header: <p>Группы клиентов</p>,
    accessorKey: 'clientGroups'
  },

  {
    header: <p>Статус</p>,
    accessorKey: 'status',
    cell: (item: any) => (
      <div className={s.statusColumn}>
        <StatusBar text={item.getValue()?.text} status={item.getValue()?.status} />

        <Button className="uix-x-button-secondary uix-x-button-size-m">Изменить скидку</Button>
      </div>
    )
  }
];
