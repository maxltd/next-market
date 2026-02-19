import { EOrderPaymentStatus, EOrderStatus } from '../model/order';

export const ORDER_STATUS_LABELS: Record<EOrderStatus, string> = {
  [EOrderStatus.CREATED]: '',
  [EOrderStatus.CANCELED]: 'Отменен',
  [EOrderStatus.AWAITING_CONFIRMATION]: 'Ожидает подтверждения',
  [EOrderStatus.CONFIRMED]: 'Подтвержден',
  [EOrderStatus.AWAITING_PAYMENT]: 'Ожидает оплаты',
  [EOrderStatus.PAYMENT_PROCESSED]: 'В обработке',
  [EOrderStatus.PAID]: 'Оплачен',
  [EOrderStatus.ON_ASSEMBLY]: 'На сборке',
  [EOrderStatus.DELIVERING]: 'В пути',
  [EOrderStatus.DELIVERED]: 'Доставлен',
  [EOrderStatus.RETURN]: 'Возврат'
};

export const ORDER_PAYMENT_STATUS_LABELS: Record<EOrderPaymentStatus, string> = {
  [EOrderPaymentStatus.AWAITING]: 'Ожидает оплаты',
  [EOrderPaymentStatus.PROCESSED]: 'В обработке',
  [EOrderPaymentStatus.CONFIRMED]: 'Оплачен',
  [EOrderPaymentStatus.REJECTED]: 'Отклонено'
};
