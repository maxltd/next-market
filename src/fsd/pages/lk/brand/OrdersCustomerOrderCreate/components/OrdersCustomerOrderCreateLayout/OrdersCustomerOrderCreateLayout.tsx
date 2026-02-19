import { FC, ReactNode } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { StatusesOrderBrand } from '@/fsd/shared/ui/Status';
import { StatusProduct } from '@/fsd/shared/ui/StatusProduct';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { OrderHeading } from '@/fsd/widgets/OrderHeading';

import { RightColumn } from '../RightColumn/RightColumn';

import s from './OrdersCustomerOrderCreateLayout.module.scss';

interface IProps {
  children: ReactNode;
}

export const OrdersCustomerOrderCreateLayout: FC<IProps> = ({ children }) => (
  <div>
    <OrderHeading heading="Заказ №ORC234414" />

    <div className={s.boxTwo}>
      <div className={s.item}>
        <Text className={s.boxHeading}>Статус</Text>

        <StatusesOrderBrand status={EOrderStatus.AWAITING_CONFIRMATION} />
      </div>

      <div className={s.item}>
        <Text className={s.boxHeading}>Номер заказа</Text>

        <div className={s.flex}>
          <Title type="h6">ORC234414</Title>

          <StatusProduct text="Маркетплейс" status="marketplace" />
        </div>
      </div>

      <div className={s.item}>
        <Text className={s.boxHeading}>Дата создания</Text>

        <Title type="h6">15 Авг. 2023 в 13:41</Title>
      </div>
    </div>

    <div className={s.columns}>
      <div className={s.left}>{children}</div>

      <div className={s.right}>
        <RightColumn />
      </div>
    </div>
  </div>
);
