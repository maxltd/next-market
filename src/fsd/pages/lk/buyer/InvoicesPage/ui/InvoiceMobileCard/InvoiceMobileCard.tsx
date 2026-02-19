import { FC } from 'react';

import { StatusesOrderBrand } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons';

import { IInvoiceMobileCard } from '../../types';

import s from './InvoiceMobileCard.module.scss';

interface IProps {
  items: IInvoiceMobileCard[];
}

export const InvoiceMobileCard: FC<IProps> = ({ items }) => {
  return (
    <div>
      {items.map((card) => (
        <div className={s.card} key={card.id}>
          <div className={s.row}>
            <div className={s.item}>
              <h6>Номер счета</h6>

              <p>{card.scoreNumber}</p>
            </div>

            <div className={s.item}>
              <h6>Номер заказа</h6>

              <p>{card.orderNumber}</p>
            </div>

            <div className={s.item}>
              <h6>Статус</h6>

              <StatusesOrderBrand status={card.status} />
            </div>

            <div className={s.item}>
              <h6>Дата</h6>

              <p>{card.date}</p>
            </div>

            <div className={s.item}>
              <h6>Итого</h6>

              <p>{card.price}</p>
            </div>
          </div>

          <Button preset="secondary" onClick={card.onButtonClick}>
            Скачать
          </Button>
        </div>
      ))}
    </div>
  );
};
