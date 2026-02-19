import { FC } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import {
  OrderItem,
  OrdersCustomerOrderCreateLayout
} from '../OrdersCustomerOrderCreate/components';

import s from './OrdersOrderConfirmed.module.scss';

export const OrdersOrderConfirmed: FC = () => (
  <CommonBrandLayout>
    <OrdersCustomerOrderCreateLayout>
      <OrderItem />

      <Box className={s.box}>
        <div className={s.boxContent}>
          <Text className={s.text}>
            В информации о выплатах не указан банковский счет. Укажите его, чтобы иметь возможность
            принять этот заказ.
          </Text>

          <Button
            className="uix-x-button-size-m"
            preset="secondaryLink"
            href="/lk/brand/accounts/add"
          >
            ДОБАВИТЬ СЧЕТ
          </Button>
        </div>
      </Box>

      <div className={s.ss}></div>
    </OrdersCustomerOrderCreateLayout>
  </CommonBrandLayout>
);
