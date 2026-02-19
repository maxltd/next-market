import { StatusBills } from '@/fsd/shared/ui/Status';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  email: string;
  date: string;
  status: 'awaitPayment' | 'inProgress' | 'paid' | 'return';
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     email: 'ceo@themomo.ru',
  //     date: '15 августа 2023',
  //     status: 'awaitPayment'
  //   }
];

export const columns = [
  {
    header: 'E-mail',
    accessorKey: 'email'
  },
  {
    header: <p>Дата</p>,
    accessorKey: 'date',
    cell: (item: any) => <p className={s.date}>{item.getValue()}</p>
  },
  {
    header: <p className={s.header}>Статус</p>,
    accessorKey: 'status',
    cell: (item: any) => <StatusBills status={item.getValue()} />
  }
];
