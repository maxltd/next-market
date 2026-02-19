import { useDisclosure } from '@mantine/hooks';
import clsx from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useCallback } from 'react';
import { useDispatch } from 'react-redux';

import { IOrderIncompleted } from '@/fsd/entities/orders/model/order';
import { cartApi } from '@/fsd/entities/orders/store/cart.api';
import {
  useFinalizeOrderCreationMutation,
  useStoreOrderDeliveryMutation,
  useStorePaymentTypeMutation
} from '@/fsd/entities/orders/store/order-create.api';
import { AlertCircleFilledIcon } from '@/fsd/shared/assets/icons/AlertCircleFilledIcon';
import { ContactUsPlate } from '@/fsd/shared/ui/ContactUsPlate';
import { Divider } from '@/fsd/shared/ui/Divider';
import { ProtectionPlate } from '@/fsd/shared/ui/ProtectionPlate';
import { Button } from '@/uix/components/buttons';
import { extractErrorsFromApi } from '@/uix/utils/errors';
import { formatPriceSimple } from '@/uix/utils/formatters';

import { PaymentDetails } from '../PaymentDetails';
import { useFormContext } from '../formContext';
import { TStep } from '../stepsController';

import s from './OrderReview.module.scss';

interface IProps {
  order: IOrderIncompleted | null;
  step: TStep;
}

export const OrderReview: FC<IProps> = ({ order, step }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [opened, { open, close }] = useDisclosure(false);
  const form = useFormContext();
  const [storeOrderDelivery] = useStoreOrderDeliveryMutation();
  const [storePaymentType] = useStorePaymentTypeMutation();
  const [finalizeOrderCreation] = useFinalizeOrderCreationMutation();

  const handleStoreDelivery = useCallback(async () => {
    try {
      const values = form.values.address;

      const response = await storeOrderDelivery({
        company_name: values.company_name,
        country_id: values.country_id,
        city: values.city,
        postcode: values.postcode,
        street: values.street,
        house_number: values.house_number,
        office: values.office
      }).unwrap();

      if (response.success) {
        form.clearErrors();

        router.push('/lk/buyer/cart/checkout/payment');
      }
    } catch (e) {
      const errors = extractErrorsFromApi(e);

      Object.entries(errors || {}).forEach(([name, error]) => {
        error && form.setFieldError(`address.${name}`, error.message);
      });
    }
  }, [form, storeOrderDelivery, router]);

  const handleCheckoutAndPaymentClick = useCallback(async () => {
    try {
      const values = form.values.payment;

      const response = await storePaymentType({
        payment_type: values.payment_type
      }).unwrap();

      if (response.success) {
        form.clearErrors();

        open();
      }
    } catch (e) {
      const errors = extractErrorsFromApi(e);

      Object.entries(errors || {}).forEach(([name, error]) => {
        error && form.setFieldError(`payment.${name}`, error.message);
      });
    }
  }, [open, form, storePaymentType]);

  const handlePaymentSent = useCallback(async () => {
    try {
      const response = await finalizeOrderCreation().unwrap();

      if (response.success && order) {
        close();

        dispatch(cartApi.util.invalidateTags([{ type: 'Cart' }]));

        router.push(`/lk/buyer/cart/checkout/done?id=${order.id}`);
      }
    } catch (e) {
      console.error(e);
    }
  }, [finalizeOrderCreation, router, close, order, dispatch]);

  const isAddressStep = step === 'address';

  let isBtdDisabled = false;

  if (step === 'payment' && !form.values.payment.payment_type) {
    isBtdDisabled = true;
  }

  return (
    <div className={s.wrapper}>
      <div className={clsx(s.reviewWrapper, s.item)}>
        <div className={s.reviewHeader}>
          <h4>Обзор заказа</h4>

          <Link href="/lk/buyer/cart">Редактировать заказ</Link>
        </div>

        <Divider noMargin />

        <div className={s.orderDetails}>
          {order?.showcases.map((showcase) => (
            <div className={s.row} key={showcase.id}>
              <p>{showcase.shop_name}</p>

              <p>{formatPriceSimple(showcase.total_sum)} руб</p>
            </div>
          ))}

          <Divider />

          <div className={s.rowGroup}>
            <div className={s.row}>
              <p>Всего без учета налога</p>

              <p>{formatPriceSimple(order?.products_sum ?? 0)} руб</p>
            </div>

            <div className={s.row}>
              <p>Стоимость доставки</p>

              <p>{formatPriceSimple(order?.delivery_sum ?? 0)} руб</p>
            </div>

            {false && (
              <div className={s.row}>
                <p>
                  НДС
                  <AlertCircleFilledIcon />
                </p>

                <p>{formatPriceSimple(order?.nds_sum ?? 0)} руб</p>
              </div>
            )}
          </div>

          <div className={clsx(s.row, s.total)}>
            <p>Итого</p>

            <p>{formatPriceSimple(order?.total_sum ?? 0)} руб</p>
          </div>

          <Button
            preset="thirdly"
            className={s.button}
            onClick={isAddressStep ? handleStoreDelivery : handleCheckoutAndPaymentClick}
            disabled={isBtdDisabled}
          >
            {isAddressStep ? 'Выберите способ оплаты' : 'Оформить и оплатить'}
          </Button>

          <div className={s.conditions}>
            {'Оформляя заказ, вы соглашаетесь с '}

            <a
              href="https://themono.notion.site/THE-MONO-fc75290457e3447d8bed7a9de6feb9fa"
              target="_blank"
            >
              Условиями предоставления услуг
            </a>
          </div>
        </div>
      </div>

      <ProtectionPlate className={s.item} />

      <ContactUsPlate className={s.item} />

      <PaymentDetails
        orderNumber={order?.number ?? ''}
        totalSum={order?.total_sum ?? 0}
        opened={opened}
        onClose={close}
        onSubmit={handlePaymentSent}
      />
    </div>
  );
};
