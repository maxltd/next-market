import { FC } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import {
  OrderItem,
  OrdersCustomerOrderCreateLayout
} from '../OrdersCustomerOrderCreate/components';

import s from './OrdersOrderConfirmFinal.module.scss';

export const OrdersOrderConfirmFinal: FC = () => (
  <CommonBrandLayout>
    <OrdersCustomerOrderCreateLayout>
      <OrderItem />

      <Box className={s.box}>
        <div className={s.boxContent}>
          <Button className="uix-x-button-thirdly btn">Подтвердить заказ</Button>

          <Text style="p4" className={s.text}>
            Подтверждая этот заказ, вы соглашаетесь с нашими
            <span className={s.underline}>условиями обслуживания</span>
          </Text>

          <Text style="p4" className={s.text}>
            Если это ваш действующий клиент, перед подтверждением убедитесь, что он указан как
            <span className={s.underline}>действующий продавец.</span>
          </Text>
        </div>
      </Box>

      <div className={s.ss}></div>
    </OrdersCustomerOrderCreateLayout>
  </CommonBrandLayout>
);
