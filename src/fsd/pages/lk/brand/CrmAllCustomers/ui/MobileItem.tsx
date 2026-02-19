import { FC } from 'react';

import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';
import Image from 'next/image';
import s from './MobileItem.module.scss';

interface Iprops {
  buyerName: string;
  buyerEmail: string;
  buyerImage: string;
  commission: string;
  location: string;
  statusText: string;
  status: TStatusBar;
}

export const MobileItem: FC<Iprops> = ({
  buyerName,
  buyerImage,
  buyerEmail,
  commission,
  location,
  statusText,
  status
}) => (
  <div className={s.table}>
    <div className={s.row}>
      <div className={s.product}>
        <Image src={buyerImage} alt="category-image" width={40} height={40} />

        <div>
          <h5>{buyerName}</h5>

          <p className={s.email}>{buyerEmail}</p>
        </div>
      </div>
    </div>

    <div className={s.row}>
      <h5>Статус</h5>

      <StatusBar text={statusText} status={status} />
    </div>

    <div className={s.row}>
      <h5>Комиссия</h5>

      <p>{commission}</p>
    </div>

    <div className={s.row}>
      <h5>Расположение</h5>

      <p>{location}</p>
    </div>

    <div className={s.column}>
      <Button className="uix-x-button-secondary uix-x-button-size-m">Cоздать заказ</Button>

      <Button className="uix-x-button-secondary uix-x-button-size-m">Посмотреть</Button>
    </div>
  </div>
);
