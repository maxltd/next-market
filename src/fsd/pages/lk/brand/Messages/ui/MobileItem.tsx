import Link from 'next/link';
import { FC } from 'react';

import s from './MobileItem.module.scss';

interface Iprops {
  name: string;
  categories?: string;
  message: string;
  time: string;
  dialogLink: string;
}

export const MobileItem: FC<Iprops> = ({ name, categories, message, time, dialogLink }) => {
  return (
    <Link href={dialogLink} className={s.table}>
      <div className={s.row}>
        <h5>{name}</h5>

        <p className={s.date}>{time}</p>
      </div>

      <div className={s.column}>
        <h5 className={s.overflow}>{message}</h5>

        <p className={s.overflow}>{categories}</p>
      </div>
    </Link>
  );
};
