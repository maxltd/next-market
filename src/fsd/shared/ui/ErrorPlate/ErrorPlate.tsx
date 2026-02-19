import { FC } from 'react';
import clsx from 'clsx';

import s from './ErrorPlate.module.scss';

interface IProps {
  className?: string;
}

export const ErrorPlate: FC<IProps> = ({className}) => (
  <div className={clsx(s.wrapper, className)}>
    <p>К сожалению, ваш платеж не удался. Ваш заказ будет приостановлен до тех пор, пока не будет произведена успешная оплата. Пожалуйста, выберите один из вариантов оплаты ниже или обратитесь в службу поддержки клиентов, если вам нужна помощь</p>
  </div>
);
