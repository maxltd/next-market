import { FC } from 'react';

import { ORDER_PAYMENT_STATUS_LABELS } from '@/fsd/entities/orders/constants/order';
import { EOrderStatus, IOrderBuyer } from '@/fsd/entities/orders/model/order';
import { PayCardIcon } from '@/fsd/shared/assets/icons/PayCardIcon';
import { WarningIcon } from '@/fsd/shared/assets/icons/WarningIcon';
import { Button } from '@/uix/components/buttons';

import s from './ColumnBilling.module.scss';

interface IColumnBilling {
  order: IOrderBuyer;
  onButtonClick?: () => void;
}

export const ColumnBilling: FC<IColumnBilling> = ({ order, onButtonClick }) => {
  return (
    <div className={s.column}>
      <PayCardIcon className={s.payIcon} />

      <div className={s.content}>
        <p>Статус оплаты</p>

        <div className={s.container}>
          <WarningIcon className={s.warningIcon} />

          {order.payment_status && (
            <h5 className={s.title}>{ORDER_PAYMENT_STATUS_LABELS[order.payment_status]}</h5>
          )}
        </div>

        <Button
          onClick={onButtonClick}
          preset="thirdly"
          disabled={order.status !== EOrderStatus.AWAITING_PAYMENT}
        >
          ЗАПЛАТИТЬ СЕЙЧАС
        </Button>
      </div>
    </div>
  );
};
