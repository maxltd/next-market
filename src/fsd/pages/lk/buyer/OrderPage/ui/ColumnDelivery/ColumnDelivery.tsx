import { FC } from 'react';

import { TrackIcon } from '@/fsd/shared/assets/icons/TrackIcon';

import s from './ColumnDelivery.module.scss';

interface IProps {
  deliveryStatus: string;
}

export const ColumnDelivery: FC<IProps> = ({ deliveryStatus }) => {
  return (
    <div className={s.column}>
      <TrackIcon className={s.trackIcon} />

      <div className={s.content}>
        <p>Ориентировочная доставка</p>

        <h5 className={s.subcontent}>{deliveryStatus}</h5>
      </div>
    </div>
  );
};
