import { useRouter } from 'next/router';
import { FC, useState } from 'react';

import { ORDER_PAYMENT_STATUS_LABELS } from '@/fsd/entities/orders/constants/order';
import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import {
  useCancelOrderMutation,
  useGetOrderInfoQuery
} from '@/fsd/entities/orders/store/order-buyer.api';
import { DeclineOrderModal } from '@/fsd/shared/ui/Modal/DeclineOrderModal';
import { PaymentDetailsModal } from '@/fsd/shared/ui/Modal/PaymentDetailsModal/PaymentDetailsModal';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons';
import { getQueryStringParam } from '@/uix/utils/router';

import { ColumnBilling } from './ui/ColumnBilling/ColumnBilling';
import { ColumnDelivery } from './ui/ColumnDelivery/ColumnDelivery';
import { OrderCard } from './ui/OrderCard/OrderCard';

import s from './OrderPage.module.scss';

export const OrderPage: FC = () => {
  const router = useRouter();
  const [cancelOrder] = useCancelOrderMutation();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: orderData } = useGetOrderInfoQuery(uid || '', { skip: !uid });

  const order = orderData ? orderData.data : null;
  const orderStatus = order?.status ?? null;
  const orderPaymentStatus = order?.payment_status ?? null;

  const [isDeclineOrderModalVisible, setIsDeclineOrderModalVisible] = useState(false);
  const [isOrderDetailsModalVisible, setIsOrderDetailsModalVisible] = useState(false);

  return (
    <CommonBuyerLayout>
      <div className={s.upper}>
        <h3 className={s.title}>{order?.number}</h3>

        <Button
          className="uix-x-button-secondary"
          onClick={() => setIsDeclineOrderModalVisible(true)}
          disabled={!order || order.status === EOrderStatus.CANCELED}
        >
          ОТМЕНИТЬ ЗАКАЗ
        </Button>
      </div>

      <div className={s.columns}>
        <ColumnDelivery
          deliveryStatus={orderPaymentStatus ? ORDER_PAYMENT_STATUS_LABELS[orderPaymentStatus] : ''}
        />

        {order && (
          <ColumnBilling order={order} onButtonClick={() => setIsOrderDetailsModalVisible(true)} />
        )}
      </div>

      {order && <OrderCard order={order} />}

      <DeclineOrderModal
        opened={isDeclineOrderModalVisible}
        onClose={() => setIsDeclineOrderModalVisible(false)}
        onConfirm={() => {
          if (order) {
            cancelOrder(order.id)
              .unwrap()
              .then(() => setIsDeclineOrderModalVisible(false));
          }
        }}
      />

      <PaymentDetailsModal
        status={orderStatus}
        price={order?.total_sum ?? 0}
        orderNuber={order?.number ?? ''}
        opened={isOrderDetailsModalVisible}
        onClose={() => setIsOrderDetailsModalVisible(false)}
      />
    </CommonBuyerLayout>
  );
};
