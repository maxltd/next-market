import Image from 'next/image';
import { FC, useState } from 'react';

import { CircleArrowRightIcon } from '@/fsd/shared/assets/icons/CircleArrowRightIcon';
import { ProductsWithDelayModal } from '@/fsd/shared/ui/Modal/ProductsWithDelayModal';
import { StatusBills, StatusOrderBrand } from '@/fsd/shared/ui/Status';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps } from '../components';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { OrderHeading } from '@/fsd/widgets/OrderHeading';
import s from './OrdersOrderCreated.module.scss';

export const OrdersOrderCreated: FC = () => {
  const [isProductsWithDelayModalVisible, setIsProductsWithDelayModal] = useState(false);

  const handleClick = () => {
    setIsProductsWithDelayModal(
      (isProductsWithDelayModalVisible) => !isProductsWithDelayModalVisible
    );
  };

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <OrderHeading heading="Заказ №ORC234414" />

      <div className={s.boxTwo}>
        <div className={s.item}>
          <Text className={s.boxHeading}>Статус</Text>

          <StatusBills status={EOrderStatus.AWAITING_CONFIRMATION} />
        </div>

        <div className={s.item}>
          <Text className={s.boxHeading}>Номер заказа</Text>

          <div className={s.flex}>
            <Title type="h6">ORC234414</Title>

            <StatusOrderBrand status="marketplace" />
          </div>
        </div>

        <div className={s.item}>
          <Text className={s.boxHeading}>Дата создания</Text>

          <Title type="h6">15 Авг. 2023 в 13:41</Title>
        </div>
      </div>

      <div className={s.columns}>
        <div className={s.left}>
          <div className={s.leftItem}>
            <div className={s.leftHeading}>
              <Title type="h6">Товары</Title>

              <Button
                preset="secondaryLink"
                href="/lk/brand/orders/order-edit"
                className="uix-x-button-size-m special"
              >
                ИЗМЕНИТЬ ЗАКАЗ
              </Button>
            </div>

            <div className={s.leftRow}>
              <Image
                className={s.image}
                src="/assets/images/example-cetagory.png"
                alt="category-image"
                width={40}
                height={40}
              />

              <div className={s.item}>
                <p className={s.heading}>Духи №16 - Шафран и Амбра </p>

                <p className={s.subheading}>Артикул: #327255791981</p>
              </div>

              <div className={s.leftSubRow}>
                <p>1 x 2,37 руб</p>

                <p>2,37 руб</p>
              </div>
            </div>

            <div className={s.leftText}>
              <p> Итого:</p>

              <p>2,37 руб</p>
            </div>

            <div className={s.leftText}>
              <p className={s.finalSum}>Всего:</p>

              <p className={s.finalSum}>2,37 руб</p>
            </div>

            <div className={s.leftText}>
              <p> Размер комиссии (6%):</p>

              <p>2,37 руб</p>
            </div>
          </div>

          <div className={s.subLeft}>
            <p>
              В информации о выплатах не указан банковский счет. Укажите его, чтобы иметь
              возможность принять этот заказ.
            </p>

            <Button preset="secondaryLink" href="/lk/brand/accounts/add">
              добавить счет
            </Button>
          </div>
        </div>

        <div className={s.right}>
          <div className={s.rightItem}>
            <Title type="h6">Broadway, г.Омск</Title>

            <Text style="p6">Email: с**@themono.ru</Text>
          </div>

          <div className={s.rightSubItem}>
            <CircleArrowRightIcon />

            <div>
              <p className={s.text}>Заказ создан</p>

              <p className={s.subtext}>Заказ создан ООО «ЯР.МАРКА» </p>
            </div>
          </div>
        </div>
      </div>

      <ProductsWithDelayModal opened={isProductsWithDelayModalVisible} onClose={handleClick} />
    </CommonBrandLayout>
  );
};
