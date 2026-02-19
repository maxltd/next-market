export interface IShippingZone {
  id: string;
  geo_countries_ids: number[];
  showcases_ids: string[];
  free_shipping_above: number;
  first_order_minimum: number;
  minimum_reorder_amount: number;
}
