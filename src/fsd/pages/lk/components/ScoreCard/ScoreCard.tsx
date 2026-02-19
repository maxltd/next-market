import { FC } from 'react';

import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '../Button/Button';

import s from './ScoreCard.module.scss';

type TButtonStatus = 'invoice' | 'pay' | 'download';

interface IProps {
  text: string;
  invoice: string;
  orderNumber: string;
  date: string;
  totalPrice: string;
  button: TButtonStatus;
  status: TStatusBar;
}

// eslint-disable-next-line import/no-unused-modules
export const ScoreCard: FC<IProps> = ({
  invoice,
  orderNumber,
  date,
  totalPrice,
  status,
  button,
  text
}) => (
  <div className={s.invoiceData}>
    <p className={s.invoice}>{invoice}</p>

    <p className={s.orderNumber}>{orderNumber}</p>

    <StatusBar className={s.status} status={status} text={text} />

    <data className={s.date}>{date}</data>

    <p className={s.totalPrice}>{totalPrice}</p>

    <Button type={button} />
  </div>
);
