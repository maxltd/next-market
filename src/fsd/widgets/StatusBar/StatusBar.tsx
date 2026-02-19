import { FC, ReactNode } from 'react';

import s from './StatusBar.module.scss';

export type TStatusBar =
  | 'decline'
  | 'awaitPayment'
  | 'paid'
  | 'onAssembly'
  | 'delivering'
  | 'delivered';
interface IProps {
  status: TStatusBar;
  text: ReactNode;
  className?: string;
}

export const StatusBar: FC<IProps> = ({ status = 'decline', text = 'text', className = '' }) => {
  const classNames = {
    decline: s.decline,
    awaitPayment: s.awaitPayment,
    paid: s.paid,
    onAssembly: s.onAssembly,
    delivering: s.delivering,
    delivered: s.delivered
  };

  return <p className={`${classNames[status]} ${s.status} ${className}`}>{text}</p>;
};
