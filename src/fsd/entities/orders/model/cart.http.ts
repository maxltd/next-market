import { ICart, ICartShort } from './cart';

export interface ICartProductRequest {
  product_variant_id: string;
  quantity: number;
}

export interface ICartProductsRequest {
  products: ICartProductRequest[];
}

export interface ICheckoutCartRequest {
  showcases_ids: string[];
}

export interface ICartResponse {
  success: boolean;
  data: ICart;
}

export interface ICartShortResponse {
  success: boolean;
  data: ICartShort;
}

export interface IEmptySuccessResponse {
  success: boolean;
}
