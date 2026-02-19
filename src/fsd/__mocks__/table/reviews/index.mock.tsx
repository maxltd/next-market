import Image from 'next/image';
import { ReactElement, useState } from 'react';

import { StarFullfieldIcon } from '@/fsd/shared/assets/icons/StarFullfieldIcon';
import { StarHalfFilledIcon } from '@/fsd/shared/assets/icons/StarHalfFilledIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Button } from '@/uix/components/buttons';

import s from './mock.module.scss';

type TMyData = {
  id: number;
  state: {
    checkbox: ReactElement;
  };
  date: string;
  client: string;
  grade: string;
  reviewText: string;
  orderedProducts: ReactElement;
};

export const data: TMyData[] = [
  //   {
  //     id: 1,
  //     state: {
  //       checkbox: <CheckboxNew />
  //     },
  //     date: '12 сент. 2023',
  //     client: 'Варнава',
  //     grade: '4,5',
  //     reviewText:
  //       'Текст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзыва',
  //     orderedProducts: <div />
  //   },
  //   {
  //     id: 2,
  //     state: {
  //       checkbox: <CheckboxNew />
  //     },
  //     date: '12 сент. 2023',
  //     client: 'Варнава',
  //     grade: '4,5',
  //     reviewText:
  //       'Текст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзыва',
  //     orderedProducts: <div />
  //   }
];

export const ComponentColumns = () => {
  const [isResponseModalVisible, setIsResponseModalVisible] = useState(false);

  const columns = [
    {
      header: <Checkbox size="sm" />,
      accessorKey: 'state',
      cell: (props: any) => <div>{props.getValue()?.checkbox}</div>
    },
    {
      header: <p>Дата</p>,
      accessorKey: 'date'
    },
    {
      header: <p>Оценка</p>,
      accessorKey: 'client'
    },
    {
      header: <p>Оценка</p>,
      accessorKey: 'grade',
      cell: (props: any) => (
        <div className={s.tdFlex}>
          <p>{props.getValue()}</p>

          <StarFullfieldIcon />

          <StarFullfieldIcon />

          <StarFullfieldIcon />

          <StarFullfieldIcon />

          <StarHalfFilledIcon />
        </div>
      )
    },
    {
      header: <p>Дата</p>,
      accessorKey: 'reviewText'
    },
    {
      header: <p>Заказанные товары</p>,
      accessorKey: 'orderedProducts',
      cell: () => (
        <div className={s.boxImages}>
          <div className={s.imagesFlex}>
            <Image
              className={s.image}
              src={'/assets/images/Reviews/banka.png'}
              alt="item-image"
              width={36}
              height={36}
            />

            <Image
              className={s.image}
              src={'/assets/images/Reviews/banka-2.png'}
              alt="item-image"
              width={36}
              height={36}
            />

            <Image
              className={s.image}
              src={'/assets/images/Reviews/temp.png'}
              alt="item-image"
              width={36}
              height={36}
            />

            <div className={s.image}>
              <p>+6</p>

              <p>еще</p>
            </div>
          </div>

          <Button
            preset="secondary"
            className="uix-x-button-size-m"
            onClick={() => setIsResponseModalVisible(true)}
          >
            ОТВЕТИТЬ
          </Button>
        </div>
      )
    }
  ];

  return {
    columns,
    isResponseModalVisible,
    setIsResponseModalVisible
  };
};
