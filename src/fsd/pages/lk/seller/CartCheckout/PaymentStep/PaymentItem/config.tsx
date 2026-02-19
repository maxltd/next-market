import { ReactNode } from 'react';

import { EOrderPaymentType } from '@/fsd/entities/orders/model/order';
import { CardIcon } from '@/fsd/shared/assets/icons/billing/CardIcon';
import { SberPayIcon } from '@/fsd/shared/assets/icons/billing/SberPayIcon';
import { SbpIcon } from '@/fsd/shared/assets/icons/billing/SbpIcon';

export type PaymentConfig = {
  name: string;
  value: EOrderPaymentType;
  icon: ReactNode | null;
};

export const config: Record<EOrderPaymentType, PaymentConfig> = {
  [EOrderPaymentType.BANK_CARD]: {
    name: 'Оплата банковской картой',
    value: EOrderPaymentType.BANK_CARD,
    icon: <CardIcon />
  },
  [EOrderPaymentType.SBP]: {
    name: 'Система быстрых платежей',
    value: EOrderPaymentType.SBP,
    icon: <SbpIcon />
  },
  [EOrderPaymentType.SBER_PAY]: {
    name: 'SberPay',
    value: EOrderPaymentType.SBER_PAY,
    icon: <SberPayIcon />
  },
  [EOrderPaymentType.REQUISITES]: {
    name: 'Оплата по реквизитам',
    value: EOrderPaymentType.REQUISITES,
    icon: null
  }
};
