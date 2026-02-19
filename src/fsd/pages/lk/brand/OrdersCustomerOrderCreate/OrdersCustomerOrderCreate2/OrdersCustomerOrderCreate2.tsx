import Link from 'next/link';
import { FC } from 'react';

import { Product } from '@/fsd/entities/products/ui/Product';
import { BoxSeamIcon } from '@/fsd/shared/assets/icons/BoxSeamIcon';
import { CarretDownFilledIcon } from '@/fsd/shared/assets/icons/CarretDownFilledIcon';
import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { OrderItem, OrdersCustomerOrderCreateLayout } from '../components';

import s from './OrdersCustomerOrderCreate2.module.scss';

export const OrdersCustomerOrderCreate2: FC = () => (
  <CommonBrandLayout>
    <OrdersCustomerOrderCreateLayout>
      <OrderItem compensationText={false} />

      <Box className={s.box}>
        <div className={s.boxHeading}>
          <Title type="h6">Доставка ORC234414</Title>

          <Title type="h6" className={s.delivery}>
            Ожидает отправки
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

        <Text>1. Распечатайте упаковочный лист и добавьте к своему отправлению</Text>

        <Button className={`${s.btn} uix-x-button-secondary uix-x-button-margin-top-small`}>
          СКАЧАТЬ УПАКОВОЧНЫЙ ЛИСТ
        </Button>

        <Text>2. Выберите способ отправки</Text>

        <Link href="/lk/brand/orders/customer-order-create-3" className={s.radioFlex}>
          <div className={s.radioBtn} />

          <BoxSeamIcon className={s.boxIcon} />

          <Text> Самостоятельная отправка</Text>
        </Link>

        <Button className="uix-x-button-secondary uix-x-button-cancel special">
          Отменить отправку
        </Button>
      </Box>
    </OrdersCustomerOrderCreateLayout>
  </CommonBrandLayout>
);
