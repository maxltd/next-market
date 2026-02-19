import { EOrderPaymentType, IOrderIncompleted } from './order';

export interface IOrderIncompletedResponse {
  success: boolean;
  data: IOrderIncompleted;
}

export interface IOrderDeliveryRequest {
  company_name: string;
  country_id: string;
  city: string;
  postcode: string;
  street: string;
  house_number: string;
  office: string | null;
}

export interface IOrderPaymentRequest {
  payment_type: EOrderPaymentType | string;
}
