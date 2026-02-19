import { ReactElement } from 'react';

import { Button } from '@/uix/components/buttons';
import Link from 'next/link';
import s from './mock.module.scss';

type TMyData = {
  id: number;
  buyer: {
    name: string;
    email?: string;
  };
  showcase: string;
  amountOfOrders: string;
  subscribed: {
    data: string;
    button: ReactElement;
  };
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     buyer: {
  //       name: 'Бродвей',
  //       email: 'ceo@themomo.ru'
  //     },
  //     showcase: 'OOO «ЯР. МАРКА»',
  //     amountOfOrders: '98 000 руб',
  //     subscribed: {
  //       data: '16 августа 2023 года в 16:16',
  //       button: <Button />
  //     }
  //   },
  //   {
  //     id: 2,
  //     buyer: {
  //       name: 'Название 1'
  //     },
  //     showcase: 'OOO «ЯР. МАРКА»',
  //     amountOfOrders: '0 руб',
  //     subscribed: {
  //       data: '16 августа 2023 года в 16:16',
  //       button: <Button />
  //     }
  //   }
];

export const columns = [
  {
    header: 'Покупатель',
    accessorKey: 'buyer',
    cell: (props: any) => (
      <div className={s.buyer}>
        <p className={s.name}> {props.getValue()?.name}</p>

        <p className={s.email}> {props.getValue()?.email}</p>
      </div>
    )
  },
  {
    header: 'Витрина',
    accessorKey: 'showcase',
    cell: (props: any) => <span className={s.text}>{props.getValue()}</span>
  },
  {
    header: 'Сумма заказов',
    accessorKey: 'amountOfOrders',
    cell: (props: any) => <span className={s.text}>{props.getValue()}</span>
  },
  {
    header: 'Подписался',
    accessorKey: 'subscribed',
    cell: (props: any) => (
      <div className={s.subscribed}>
        <span className={s.data}>{props.getValue()?.data}</span>

        <Button
          className="uix-x-button-secondary uix-x-button-size-m"
          element={Link}
          href="/lk/brand/orders/customer-crm-card"
        >
          отправить сообщение
        </Button>
      </div>
    )
  }
];
