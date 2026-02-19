import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';
import { ReactElement } from 'react';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  buyer: {
    name: string;
    email: string;
  };
  location: string;
  commission: string;
  status: {
    text: string;
    status: TStatusBar;
    buttonCreate: ReactElement;
    buttonLook: ReactElement;
  };
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     buyer: {
  //       name: 'Бродвей',
  //       email: 'ceo@themomo.ru'
  //     },
  //     location: 'г. Москва, DE',
  //     commission: '10%',
  //     status: {
  //       text: 'Не опубликован',
  //       status: 'awaitPayment',
  //       buttonCreate: <Button />,
  //       buttonLook: <Button />
  //     }
  //   },
  //   {
  //     id: 2,
  //     buyer: {
  //       name: 'Бродвей',
  //       email: 'ceo@themomo.ru'
  //     },
  //     location: 'г. Москва, DE',
  //     commission: '10%',
  //     status: {
  //       text: 'Не опубликован',
  //       status: 'awaitPayment',
  //       buttonCreate: <Button />,
  //       buttonLook: <Button />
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
    header: 'Расположение',
    accessorKey: 'location'
  },
  {
    header: 'Комиссия',
    accessorKey: 'commission'
  },

  {
    header: 'Статус',
    accessorKey: 'status',
    cell: (item: any) => (
      <div className={s.statusColumn}>
        <StatusBar text={item.getValue()?.text} status={item.getValue()?.statsus} />

        <Button className="uix-x-button-secondary uix-x-button-size-m">Cоздать заказ</Button>

        <Button className="uix-x-button-secondary uix-x-button-size-m">Посмотреть</Button>
      </div>
    )
  }
];
