import Image from 'next/image';
import { ReactElement, useState } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { CommonRedactButton } from '@/fsd/shared/ui/CommonRedactButton/CommonRedactButton';
import { Button } from '@/uix/components/buttons';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  state: {
    checkbox: ReactElement;
  };
  product: {
    image: string;
    name: string;
    description: string;
  };
  vendorСode: string;
  solution: string;
  inStock: string;
  reserved: string;
  price: {
    sum: string;
    button: ReactElement;
  };
};

export const data: TMyData[] = [
  {
    id: 1,
    state: {
      checkbox: <Checkbox size="sm" />
    },
    product: {
      image: '/assets/images/example-cetagory.png',
      name: 'Духи №16 - Шафран и Амбра ',
      description: 'Название по дефолту'
    },

    vendorСode: '327255791981',
    solution: 'Продолжать продажи',

    inStock: '100',
    reserved: '0,00',
    price: {
      sum: '0,00',
      button: <Button />
    }
  },
  {
    id: 1,
    state: {
      checkbox: <Checkbox size="sm" />
    },
    product: {
      image: '/assets/images/example-cetagory.png',
      name: 'Духи №16 - Шафран и Амбра ',
      description: 'Название по дефолту'
    },

    vendorСode: '327255791981',
    solution: 'Продолжать продажи',

    inStock: '100',
    reserved: '0,00',
    price: {
      sum: '0,00',
      button: <Button />
    }
  }
];

export const ColumnsComponent = () => {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive((active) => !active);
  };

  const columns = [
    {
      header: <Checkbox size="sm" />,
      accessorKey: 'state',
      cell: (props: any) => <div>{props.getValue()?.checkbox}</div>
    },
    {
      header: 'Товар',
      accessorKey: 'product',
      cell: (props: any) => (
        <div className={s.product}>
          <Image
            src={'/assets/images/example-cetagory.png'}
            alt="category-image"
            width={40}
            height={40}
          />

          <div>
            <p className={s.name}> {props.getValue()?.name}</p>

            <p className={s.description}> {props.getValue()?.description}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Артикул',
      accessorKey: 'vendorСode'
    },
    {
      header: 'Решение',
      accessorKey: 'solution'
    },
    {
      header: 'В наличии',
      accessorKey: 'inStock',
      cell: (props: any) => <span className={s.count}>{props.getValue()}</span>
    },
    {
      header: 'Зарезервировано',
      accessorKey: 'reserved'
    },

    {
      header: 'Цена',
      accessorKey: 'price',
      cell: (props: any) => (
        <div className={s.price}>
          <span>{props.getValue()?.sum}</span>

          <CommonRedactButton onClickRedact={handleClick} />
        </div>
      )
    }
  ];

  return {
    active,
    handleClick,
    columns
  };
};
