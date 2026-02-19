import { FC } from 'react';

import { AlertCircleIcon } from '@/fsd/shared/assets/icons/AlertCircleIcon';
import { StatusDepositoryProduct } from '@/fsd/shared/ui/Status';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { Product } from '@/fsd/entities/products/ui/Product';
import s from './OrderItem.module.scss';

interface IProps {
  compensationText?: boolean;
}

export const OrderItem: FC<IProps> = ({ compensationText = true }) => (
  <div className={s.leftItem}>
    <div className={s.leftHeading}>
      <Title type="h6">Товары</Title>

      <Button
        preset="secondaryLink"
        href="/lk/brand/orders/order-edit"
        className="uix-x-button-size-m special"
      >
        изменить заказ
      </Button>
    </div>

    <div className={s.leftRow}>
      <div className={s.itemRow}>
        <Product />

        <StatusDepositoryProduct status="reserve" />
      </div>

      <div className={s.leftSubRow}>
        <p>1 x 2,37 руб</p>

        <p>2,37 руб</p>
      </div>
    </div>

    <div className={s.leftText}>
      <p> Итого:</p>

      <p>2,37 руб</p>
    </div>

    <div className={s.leftText}>
      <p className={s.heading}> Всего:</p>

      <p className={s.heading}>2,37 руб</p>
    </div>

    <div className={s.leftText}>
      <p> Размер комиссии (6%):</p>

      <p>2,37 руб</p>
    </div>

    {!compensationText ? null : (
      <p className={s.lastText}>
        <AlertCircleIcon className={s.alertIcon} />
        Компенсации не будет, поскольку вы решили покрыть расходы по доставке этого заказа.
      </p>
    )}
  </div>
);
