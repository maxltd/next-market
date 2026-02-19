import { FC } from 'react';

import { Product } from '@/fsd/entities/products/ui/Product';
import { CarretDownFilledIcon } from '@/fsd/shared/assets/icons/CarretDownFilledIcon';
import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { OrderItem, OrdersCustomerOrderCreateLayout } from '../components';

import s from './OrdersCustomerOrderCreate4.module.scss';

export const OrdersCustomerOrderCreate4: FC = () => (
  <CommonBrandLayout>
    <OrdersCustomerOrderCreateLayout>
      <OrderItem />

      <Box className={s.box}>
        <div className={s.boxHeading}>
          <Title type="h6">Доставка ORC234414</Title>

          <Title type="h6" className={s.delivery}>
            Ожидает доставки
          </Title>

          <ChevronDownIcon className={s.delivery} />

          <Button className="uix-x-button-secondary uix-x-button-size-m">
            <>
              <p>Распечатать</p>

              <CarretDownFilledIcon />
            </>
          </Button>
        </div>

        <div className={s.itemFlex}>
          <Product />

          <Text className={s.itemCount}>1 x </Text>
        </div>

        <div className={s.deliveryDate}>
          <div className={s.deliveryitem}>
            <Text style="p4">Способ доставки</Text>

            <Text className={s.bold}>Отправляете сами</Text>
          </div>

          <div className={s.deliveryitem}>
            <Text style="p4">Доставка</Text>

            <Text className={s.bold}>5-7 дней</Text>
          </div>

          <div className={s.deliveryitem}>
            <Text style="p4">Отслеживания доставки</Text>

            <Text className={s.cancel}>561135145467</Text>
          </div>
        </div>
      </Box>
    </OrdersCustomerOrderCreateLayout>
  </CommonBrandLayout>
);
