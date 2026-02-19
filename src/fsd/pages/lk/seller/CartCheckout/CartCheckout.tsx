import { FC, useEffect, useMemo } from 'react';

import { useGetOrderQuery } from '@/fsd/entities/orders/store/order-create.api';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';

import { AddressStep } from './AddressStep';
import { CheckoutStepper } from './CheckoutStepper';
import { CompletedStep } from './CompletedStep';
import { OrderReview } from './OrderReview';
import { PaymentStep } from './PaymentStep';
import { FormProvider, initialValues, useForm } from './formContext';
import { TStep, getCurrentStep } from './stepsController';

import s from './CartCheckout.module.scss';

interface IProps {
  step: TStep;
}

export const CartCheckout: FC<IProps> = ({ step }) => {
  const { data: orderData } = useGetOrderQuery();

  const stepNumber = useMemo(() => getCurrentStep(step), [step]);

  const form = useForm({ initialValues });

  const order = orderData ? orderData.data : null;

  useEffect(() => {
    if (order) {
      form.initialize({
        address: {
          company_name: order.delivery.company_name || '',
          country_id: `${order.delivery.country_id || ''}`,
          city: order.delivery.city || '',
          postcode: order.delivery.postcode || '',
          street: order.delivery.street || '',
          house_number: order.delivery.house_number || '',
          office: order.delivery.office || ''
        },
        payment: {
          payment_type: order.payment_type || ''
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order]);

  return (
    <CommonGuestLayout isDark>
      <div className={s.wrapper}>
        <FormProvider form={form}>
          <CheckoutStepper
            activeStep={stepNumber}
            commonSection={<OrderReview order={order} step={step} />}
            addressSection={<AddressStep />}
            paymentSection={<PaymentStep />}
            completedStep={<CompletedStep />}
          />
        </FormProvider>
      </div>
    </CommonGuestLayout>
  );
};
