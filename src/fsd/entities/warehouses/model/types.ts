export interface IWarehouse {
  id: string;
  user_id: string;
  geo_country_id: number | null;
  name: string | null;
  street: string | null;
  house_number: string | null;
  postcode: string | null;
  city: string | null;
  nds_number: string | null;
  ogrn: string | null;
  inn: string | null;
  is_main_delivery_address: boolean | null;
  is_primary_warehouse: boolean | null;
  is_default: boolean | null;
  created_at: string;
  updated_at: string;
}
