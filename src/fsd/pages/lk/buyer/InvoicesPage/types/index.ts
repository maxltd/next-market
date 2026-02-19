import { EOrderStatus } from '@/fsd/entities/orders/model/order';

export interface IInvoiceMobileCard {
  scoreNumber: string;
  orderNumber: string;
  status: EOrderStatus;
  date: string;
  price: number;
  id: number;
  onButtonClick?: () => void;
}
