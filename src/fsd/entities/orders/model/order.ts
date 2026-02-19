import { IShowcasePreview, IShowcaseShortItem } from '../../showcases/model/types';
import { ICartProduct } from './cart';
import { IShowcaseShort } from './showcases';

export enum EOrderStatus {
  CREATED = 'CREATED',
  AWAITING_PAYMENT = 'AWAITING_PAYMENT',
  PAYMENT_PROCESSED = 'PAYMENT_PROCESSED',
  PAID = 'PAID',
  CANCELED = 'CANCELED',
  ON_ASSEMBLY = 'ON_ASSEMBLY',
  DELIVERING = 'DELIVERING',
  DELIVERED = 'DELIVERED',
  AWAITING_CONFIRMATION = 'AWAITING_CONFIRMATION',
  CONFIRMED = 'CONFIRMED',
  RETURN = 'RETURN'
}

export enum EOrderPaymentStatus {
  AWAITING = 'AWAITING',
  PROCESSED = 'PROCESSED',
  CONFIRMED = 'CONFIRMED',
  REJECTED = 'REJECTED'
}

export enum EOrderPaymentType {
  BANK_CARD = 'BANK_CARD',
  SBP = 'SBP',
  SBER_PAY = 'SBER_PAY',
  REQUISITES = 'REQUISITES'
}

enum EOrderCreateStep {
  ADDRESS = 'ADDRESS',
  PAYMENT = 'PAYMENT',
  FINISH = 'FINISH'
}

interface IOrderDelivery {
  company_name: string | null;
  country_id: number | null;
  city: string | null;
  postcode: string | null;
  street: string | null;
  house_number: string | null;
  office: string | null;
}

export interface IOrderIncompleted {
  id: string;
  is_address_different: boolean | null;
  number: string | null;
  payment_type: EOrderPaymentType | null;
  create_step: EOrderCreateStep;
  delivery_sum: number;
  nds_sum: number;
  products_sum: number;
  total_sum: number;
  delivery: IOrderDelivery;
  showcases: IShowcaseShort[];
}

export interface IOrderBuyerListItem {
  id: string;
  number: string;
  products_count: number | null;
  total_sum: number;
  status: EOrderStatus;
  payment_status: EOrderPaymentStatus | null;
  created_at: string;
  showcases: IShowcaseShortItem[];
}

export interface IOrderBuyer {
  id: string;
  number: string;
  status: EOrderStatus;
  payment_status: EOrderPaymentStatus | null;
  total_sum: number;
  showcases: IShowcasePreview[];
  products: ICartProduct[];
}
