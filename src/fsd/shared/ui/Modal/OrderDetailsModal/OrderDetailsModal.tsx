import { useDebouncedValue } from '@mantine/hooks';
import clsx from 'clsx';
import Image from 'next/image';
import { FC, MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { ICartProduct } from '@/fsd/entities/orders/model/cart';
import { EOrderStatus, IOrderBuyer } from '@/fsd/entities/orders/model/order';
import { useUpdateOrderProductsMutation } from '@/fsd/entities/orders/store/order-buyer.api';
import { Counter } from '@/fsd/shared/ui/Counter';
import { Divider } from '@/fsd/shared/ui/Divider';
import { Column, Table } from '@/fsd/shared/ui/Table';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { formatPriceSimple } from '@/uix/utils/formatters';

import { StatusesOrderBrand } from '../../Status';

import s from './OrderDetailsModal.module.scss';

interface IProps {
  showcaseId: string;
  order: IOrderBuyer;
  opened: boolean;
  onClose: () => void;
}

export const OrderDetailsModal: FC<IProps> = ({ showcaseId, order, opened, onClose }) => {
  const [updateOrderProducts] = useUpdateOrderProductsMutation();

  const modalRef = useRef<HTMLDivElement | null>(null);

  const [storedQuantity, setStoredQuantity] = useState<Record<string, number> | null>(null);

  const [storedQuantityDebounced] = useDebouncedValue(storedQuantity, 500);

  const columns: Column<ICartProduct>[] = useMemo(
    () => [
      {
        title: 'Продукт',
        alignLeft: true,
        headerCellClassName: s.tableHeaderCell,
        render: (item) => (
          <div className={s.row}>
            <Image
              className={s.image}
              src={item.main_photo_file?.path || ''}
              alt="image"
              width={40}
              height={40}
            />

            <p>{item.title}</p>
          </div>
        )
      },
      {
        title: 'Статус',
        alignLeft: true,
        headerCellClassName: s.tableHeaderCell,
        render: () => <StatusesOrderBrand status={order.status} />
      },
      {
        title: 'Цена, руб',
        alignLeft: true,
        headerCellClassName: s.tableHeaderCell,
        render: (item) => <Text>{formatPriceSimple(item.unit_price)}</Text>
      },
      {
        title: 'Кол-во, шт',
        alignLeft: true,
        headerCellClassName: s.tableHeaderCell,
        render: (item) => <Text>{item.quantity}</Text>
      },
      {
        title: 'Промежуточный итог, руб',
        alignLeft: true,
        headerCellClassName: s.tableHeaderCell,
        render: (item) => {
          if (!item.unit_price) {
            return '-';
          }

          return (
            <div className={clsx(s.row, s.rowSpaceBetween)}>
              <Text>{formatPriceSimple(item.unit_price * item.quantity)}</Text>

              <Counter
                value={item.quantity}
                disabled={order.status === EOrderStatus.CANCELED}
                onChange={(quantity) => {
                  setStoredQuantity((q) => ({ ...q, [item.product_variant_id]: quantity }));
                }}
              />
            </div>
          );
        }
      }
    ],
    [order]
  );

  const products = useMemo(
    () => order.products.filter((p) => p.showcase_id === showcaseId),
    [order, showcaseId]
  );

  const fullPrice = useMemo(
    () => products.reduce((acc, item) => acc + (item.unit_price ?? 0) * item.quantity, 0),
    [products]
  );

  const tableFooter = useMemo(
    () => ({
      rows: [
        {
          cells: [
            {
              attributes: {
                colSpan: 2
              },
              content: null
            },
            {
              attributes: {
                colSpan: 3
              },
              content: (
                <>
                  {'Промежуточный итог: '}

                  <span className={s.bold}>{formatPriceSimple(fullPrice)} руб</span>
                </>
              )
            }
          ]
        }
      ]
    }),
    [fullPrice]
  );

  const handleModalOverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (storedQuantityDebounced && storedQuantity) {
      updateOrderProducts({
        orderId: order.id,
        body: {
          products: Object.entries(storedQuantityDebounced).map(
            ([product_variant_id, quantity]) => ({
              product_variant_id,
              quantity
            })
          )
        }
      })
        .unwrap()
        .then(() => {
          setStoredQuantity(null);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storedQuantityDebounced]);

  return (
    <div
      ref={modalRef}
      onClick={handleModalOverlayClick}
      className={clsx(s.overlay, opened && s.modalVisible)}
    >
      <section className={s.container}>
        <div className={s.content}>
          <h3 className={s.title}>Детали оплаты</h3>

          <Table
            className={s.table}
            headerRowClassName={s.tableHeader}
            columns={columns}
            records={products}
            footer={tableFooter}
            border
          />

          <p className={s.attention}>
            Обязательно укажите указанный выше номер заказа в назначении платежа. Если этого не
            сделать — мы не сможем обработать ваш платеж.
          </p>

          <Divider />
        </div>
      </section>
    </div>
  );
};
