import { FC } from 'react';

import { StatusesOrderBrand } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons';

import { IInvoiceMobileCard } from '../../types';

import Link from 'next/link';
import s from './InvoiceTable.module.scss';

interface IProps {
  items: IInvoiceMobileCard[];
}

export const InvoiceTable: FC<IProps> = ({ items }) => {
  return (
    <div>
      <table className={s.table}>
        <thead>
          <tr>
            <th>Номер счета</th>

            <th>Номер заказа</th>

            <th>Статус</th>

            <th>Дата</th>

            <th>Итого, руб</th>
          </tr>
        </thead>

        <tbody>
          {items.map((order) => (
            <tr key={order.id}>
              <td>{order.scoreNumber}</td>

              <td className={s.orderNumber}>
                <Link href={`/lk/buyer/orders/${order.id}`}>{order.orderNumber}</Link>
              </td>

              <td>
                <StatusesOrderBrand status={order.status} />
              </td>

              <td>{order.date}</td>

              <td>
                <span className={s.price}>{order.price}</span>

                <Button preset="secondary" onClick={order.onButtonClick}>
                  Скачать
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
