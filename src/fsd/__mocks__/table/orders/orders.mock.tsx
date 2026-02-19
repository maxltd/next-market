import { ReactElement } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { StatusBills, StatusOrderBrand } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons';

type TMyData = {
  id: number;
  orderNumber: string;
  checkbox: ReactElement;
  retailer: string;
  placeOfDeparture: 'marketplace' | 'createByBrand'; //TStatusOrderBrand;
  date: string;
  status: 'awaitPayment' | 'inProgress' | 'paid' | 'return'; //TStatusBills;
  price: number;
  button: ReactElement;
};

export const dataOrders: TMyData[] = [
  // {
  //   id: 1,
  //   orderNumber: '№ORC234414',
  //   checkbox: <Checkbox size="sm" />,
  //   retailer: 'Название магазина ритейлера',
  //   placeOfDeparture: 'marketplace',
  //   date: '10-07-2023',
  //   status: 'awaitPayment',
  //   price: 100,
  //   button: <Button />
  // }
];

export const columnsOrders = [
  {
    header: <Checkbox size="sm" />,
    accessorKey: 'checkbox',
    cell: (item: any) => <div>{item.getValue()}</div>
  },
  {
    header: 'Номер заказа',
    accessorKey: 'orderNumber'
  },
  {
    header: 'Ретейлер',
    accessorKey: 'retailer'
  },
  {
    header: 'Откуда',
    accessorKey: 'placeOfDeparture',
    cell: (item: any) => <StatusOrderBrand status={item.getValue()} />
  },
  {
    header: 'Дата',
    accessorKey: 'date'
  },
  {
    header: 'Статус',
    accessorKey: 'status',
    cell: (item: any) => <StatusBills status={item.getValue()} />
  },
  {
    header: 'Итого, руб',
    accessorKey: 'price'
  },
  {
    header: '',
    accessorKey: 'button',
    cell: () => (
      <Button preset="secondary" className="uix-x-button-size-m">
        Смотреть заказ
      </Button>
    )
  }
];
