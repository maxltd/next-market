import { ReactElement } from 'react';

import { Checkbox } from '@/fsd/shared/ui';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  state: {
    checkbox: ReactElement;
  };
  name: string;
  clients: string;
  dataCreate: string;
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     state: {
  //       checkbox: <CheckboxNew />
  //     },
  //     name: 'Москва',
  //     clients: '2 клиента',
  //     dataCreate: '16 августа 2023 года в 16:16'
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
    accessorKey: 'name',
    cell: (props: any) => <span className={s.text}>{props.getValue()}</span>
  },
  {
    header: 'Клиенты',
    accessorKey: 'clients',
    cell: (props: any) => <span className={s.text}>{props.getValue()}</span>
  },

  {
    header: 'Дата создания',
    accessorKey: 'dataCreate',
    cell: (props: any) => <span className={s.data}>{props.getValue()}</span>
  }
];
