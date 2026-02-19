import { IShippingZone } from './shipping-zones.';

export interface IShippingZonesResponse {
  success: boolean;
  data: IShippingZone[];
}

export interface IShippingZoneResponse {
  success: boolean;
  data: IShippingZone;
}

export interface IShippingZoneRequest {
  geo_countries_ids: number[] | null;
  showcases_ids: string[] | null;
  free_shipping_above: number | null;
  first_order_minimum: number | null;
  minimum_reorder_amount: number | null;
}
