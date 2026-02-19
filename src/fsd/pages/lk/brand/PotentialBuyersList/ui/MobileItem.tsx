import Image from 'next/image';
import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { Button } from '@/uix/components/buttons';

import s from './MobileItem.module.scss';

interface Iprops {
  name: string;
  shop: string;
  image: string;
  showcase: string;
  amountOfOrders: number;
}

export const MobileItem: FC<Iprops> = ({ name, shop, showcase, amountOfOrders, image }) => {
  return (
    <div className={s.table}>
      <div className={s.row}>
        <div className={s.product}>
          <Image src={image} alt="category-image" width={40} height={40} />

          <div>
            <h5>{name}</h5>

            <p className={s.shop}>{shop}</p>
          </div>
        </div>

        <Checkbox size="sm" />
      </div>

      <div className={s.column}>
        <h5 className={s.overflow}>Название витрины/магазина/бренда</h5>

        <p className={s.overflow}>{showcase}</p>
      </div>

      <div className={s.column}>
        <div>
          <h5 className={s.overflow}>Сумма заказа</h5>

          <p>{amountOfOrders} руб</p>
        </div>

        <Button className="uix-x-button-secondary">ОТПРАВИТЬ СООБЩЕНИЕ</Button>
      </div>
    </div>
  );
};
