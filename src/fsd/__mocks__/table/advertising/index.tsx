import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';
import { ReactElement } from 'react';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  recipientType: string;
  date: string;
  messagesSent: number;
  read: string;
  conversionToOrder: string;
  status: {
    text: string;
    status: TStatusBar;
    button: ReactElement;
  };
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     recipientType: 'Подписчики',
  //     date: '15 августа 2023',
  //     messagesSent: 0,
  //     read: '0%',
  //     conversionToOrder: '0%',
  //     status: {
  //       text: 'Не опубликован',
  //       status: 'awaitPayment',
  //       button: <Button />
  //     }
  //   },
  //   {
  //     id: 2,
  //     recipientType: 'Подписчики',
  //     date: '15 августа 2023',
  //     messagesSent: 0,
  //     read: '0%',
  //     conversionToOrder: '0%',
  //     status: {
  //       text: 'Не опубликован',
  //       status: 'awaitPayment',
  //       button: <Button />
  //     }
  //   }
];

export const columns = [
  {
    header: <p>Тип получателя</p>,
    accessorKey: 'recipientType'
  },
  {
    header: <p>Дата</p>,
    accessorKey: 'date',
    cell: (item: any) => <p className={s.date}>{item.getValue()}</p>
  },
  {
    header: <p>Отправлено сообщений</p>,
    accessorKey: 'messagesSent'
  },
  {
    header: <p>% прочитанных</p>,
    accessorKey: 'read'
  },
  {
    header: <p>Конверсия в заказ</p>,
    accessorKey: 'conversionToOrder'
  },

  {
    header: <p className={s.status}>Статус</p>,
    accessorKey: 'status',
    cell: (item: any) => (
      <div className={s.statusColumn}>
        <StatusBar text={item.getValue()?.text} status={item.getValue()?.status} />

        <Button className="uix-x-button-secondary uix-x-button-size-m">Посмотреть сообщение</Button>
      </div>
    )
  }
];
