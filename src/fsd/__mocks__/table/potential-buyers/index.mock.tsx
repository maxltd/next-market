import { Button } from '@/uix/components/buttons';
import s from './mock.module.scss';

type TMyData = {
  id: number;
  buyer: {
    name: string;
    shop: string;
  };
  showcase: string;
  amountOfOrders: string;
};

export const data: TMyData[] = [
  {
    id: 1,
    buyer: {
      name: 'Бродвей',
      shop: 'Магазин одежды и обуви'
    },

    showcase: 'OOO «ЯР. МАРКА»',
    amountOfOrders: '3 000 руб'
  },
  {
    id: 2,
    buyer: {
      name: 'Бродвей',
      shop: 'Магазин одежды и обуви'
    },

    showcase: 'OOO «ЯР. МАРКА»',
    amountOfOrders: '3 000 руб'
  }
];

export const columns = [
  {
    header: 'Покупатель',
    accessorKey: 'buyer',
    cell: (props: any) => (
      <div className={s.buyer}>
        <p className={s.name}> {props.getValue()?.name}</p>

        <p className={s.shop}> {props.getValue()?.shop}</p>
      </div>
    )
  },
  {
    header: 'Витрина',
    accessorKey: 'showcase'
  },
  {
    header: 'Сумма заказов',
    accessorKey: 'amountOfOrders',
    cell: (props: any) => (
      <div className={s.amountOfOrders}>
        <p>{props.getValue()}</p>

        <Button className="uix-x-button-secondary">ОТПРАВИТЬ СООБЩЕНИЕ</Button>
      </div>
    )
  }
];
