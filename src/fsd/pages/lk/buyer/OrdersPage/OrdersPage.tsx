import dayjs from 'dayjs';
import Link from 'next/link';
import { FC, useState } from 'react';

import { IOrderBuyerListItem } from '@/fsd/entities/orders/model/order';
import { useGetOrdersQuery } from '@/fsd/entities/orders/store/order-buyer.api';
import { ButtonPaginationCountItem } from '@/fsd/shared/ui/ButtonPaginationCountItem/ButtonPaginationCountItem';
import { PaymentDetailsModal } from '@/fsd/shared/ui/Modal/PaymentDetailsModal/PaymentDetailsModal';
import { PaginationPagesDesktop } from '@/fsd/shared/ui/PaginationPagesDesktop/PaginationPagesDesktop';
import { StatusesOrderBrand } from '@/fsd/shared/ui/Status';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons/Button';

import { OrdersMobileCard } from './ui/OrdersMobileCard';

import s from './OrdersPage.module.scss';

export const OrdersPage: FC = () => {
  const { data: ordersData } = useGetOrdersQuery();

  const [currentState, setCurrentState] = useState(0);
  const [isOrderDetailsModalVisible, setIsOrderDetailsModalVisible] = useState(false);
  const [orderForView, setOrderForView] = useState<IOrderBuyerListItem | null>(null);

  const orders = ordersData ? ordersData.data : [];

  return (
    <div className={s.wrapper}>
      <CommonBuyerLayout>
        <h3 className={s.contentTitle}>Заказы</h3>

        <table className={s.table}>
          <thead>
            <tr>
              <th>Заказ</th>

              <th>Бренд</th>

              <th>Кол-во</th>

              <th>Дата</th>

              <th>Расположение</th>

              <th>Статус</th>
            </tr>
          </thead>

          {orders.length ? (
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <Link href={`/lk/buyer/orders/${order.id}`}>{order.number}</Link>
                  </td>

                  <td className={s.brandTitle}>
                    {order.showcases.map((s) => s.shop_name).join(', ')}
                  </td>

                  <td>{order.products_count}</td>

                  <td>{dayjs(order.created_at).format('DD-MM-YYYY')}</td>

                  <td>Маркетплейс</td>

                  <td className={s.status}>
                    <StatusesOrderBrand
                      status={order.status}
                      className={s.statusBlock}
                      onClick={() => {
                        setOrderForView(order);
                        setIsOrderDetailsModalVisible(true);
                      }}
                    />

                    <Button preset="secondary" onClick={() => {}} disabled>
                      счет-фактура
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          ) : (
            <tbody>
              <tr>
                <td></td>

                <td></td>

                <td></td>

                <td className={s.emptyTableText}>Вы еще не разместили ни одного заказа</td>

                <td></td>

                <td></td>
              </tr>
            </tbody>
          )}
        </table>

        {Boolean(orders.length) && (
          <div className={s.mobileContent}>
            {orders.map((order) => (
              <OrdersMobileCard order={order} key={order.id} />
            ))}
          </div>
        )}

        <PaymentDetailsModal
          status={orderForView?.status}
          price={orderForView?.total_sum ?? 0}
          orderNuber={orderForView?.number ?? ''}
          opened={isOrderDetailsModalVisible}
          onClose={() => setIsOrderDetailsModalVisible(false)}
        />

        {false && (
          <div className={s.tableFooter}>
            <PaginationPagesDesktop />

            <ButtonPaginationCountItem
              buttonCurrentState={currentState}
              on10Click={() => setCurrentState(0)}
              on100Click={() => setCurrentState(1)}
              on250Click={() => setCurrentState(2)}
            />
          </div>
        )}
      </CommonBuyerLayout>
    </div>
  );
};
