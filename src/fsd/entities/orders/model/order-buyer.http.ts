import { IOrderBuyer, IOrderBuyerListItem } from './order';

export interface IOrderBuyerListResponse {
  success: boolean;
  data: IOrderBuyerListItem[];
}

export interface IOrderBuyerResponse {
  success: boolean;
  data: IOrderBuyer;
}
