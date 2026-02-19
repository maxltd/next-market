import { Radio } from '@mantine/core';
import { FC, useCallback, useState } from 'react';

import { EOrderPaymentType } from '@/fsd/entities/orders/model/order';
import { ErrorPlate } from '@/fsd/shared/ui/ErrorPlate';

import { useFormContext } from '../formContext';
import { PaymentItem } from './PaymentItem';

import s from './PaymentStep.module.scss';

const cardsConfig = [
  {
    method: EOrderPaymentType.BANK_CARD,
    disabled: true
  },
  {
    method: EOrderPaymentType.SBP,
    disabled: true
  },
  {
    method: EOrderPaymentType.SBER_PAY,
    disabled: true
  },
  {
    method: EOrderPaymentType.REQUISITES,
    disabled: false
  }
];

export const PaymentStep: FC = () => {
  const [isError] = useState(false);
  const form = useFormContext();

  const onMethodChange = useCallback(
    (value: string) => form.setFieldValue('payment.payment_type', value),
    [form]
  );

  return (
    <>
      {isError && <ErrorPlate className={s.error} />}

      <div className={s.wrapper}>
        <div className={s.header}>
          <p>Вариант оплаты</p>
        </div>

        <Radio.Group {...form.getInputProps('payment.payment_type')}>
          {cardsConfig.map((item) => (
            <PaymentItem
              key={item.method}
              className={s.paymentItem}
              method={item.method}
              onChange={onMethodChange}
              disabled={item.disabled}
            />
          ))}
        </Radio.Group>
      </div>
    </>
  );
};
