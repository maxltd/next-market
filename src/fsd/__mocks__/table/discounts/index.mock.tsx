import { ReactElement } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  state: {
    checkbox: ReactElement;
  };
  name: string;
  discount: string;
  minOrderPrice: string;
  clientGroups: string;
  status: {
    text: string;
    status: TStatusBar;
    buttonEdit: ReactElement;
  };
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     state: {
  //       checkbox: <CheckboxNew />
  //     },
  //     name: 'Название 1',
  //     discount: '10%',
  //     minOrderPrice: '7 000 руб',
  //     clientGroups: 'Существующие розничные продавцы',
  //     status: {
  //       text: 'Активна',
  //       status: 'delivered',
  //       buttonEdit: <Button />
  //     }
  //   },
  //   {
  //     id: 2,
  //     name: 'Название 2',
  //     state: {
  //       checkbox: <CheckboxNew />
  //     },
  //     discount: '10%',
  //     minOrderPrice: '7 000 руб',
  //     clientGroups: 'Всем розничным торговцам',
  //     status: {
  //       text: 'Неактивна',
  //       status: 'awaitPayment',
  //       buttonEdit: <Button />
  //     }
  //   }
];

export const columns = [
  {
    header: <Checkbox size="sm" />,
    accessorKey: 'state',
    cell: (props: any) => <div>{props.getValue()?.checkbox}</div>
  },
  {
    header: 'Название',
    accessorKey: 'name'
  },
  {
    header: 'Скидка',
    accessorKey: 'discount'
  },
  {
    header: 'Минимальная стоимость заказа',
    accessorKey: 'minOrderPrice'
  },
  {
    header: 'Группы клиентов',
    accessorKey: 'clientGroups'
  },
  {
    header: 'Статус',
    accessorKey: 'status',
    cell: (item: any) => (
      <div className={s.status}>
        <StatusBar
          className={s.statusBar}
          text={item.getValue()?.text}
          status={item.getValue()?.status}
        />

        <Button className="uix-x-button-secondary">Изменить скидку</Button>
      </div>
    )
  }
];
