import { TFile } from '@/uix/types/files';

import { IShowcaseOwnedItem, IShowcasePublic } from '../../showcases/model/types';

export enum EProductVariantType {
  size = 'size',
  color = 'color',
  material = 'material',
  other = 'other'
}

export enum EPublishType {
  PUBLIC = 'public',
  MANUAL_ORDERS = 'manual-orders',
  NOT_PUBLISHED = 'NOT_PUBLISHED'
}

export interface IProductVariantRaw {
  type: EProductVariantType;
  value: string;
}

export interface IProductPublic {
  id: string;
  category_id: string | null;
  geo_country_produced_id: number | null;
  showcase: IShowcasePublic | null;
  vendor_code: string | null;
  barcode: string | null;
  title: string | null;
  description: string | null;
  gallery: TFile[] | null;
  main_photo_file: TFile | null;
  unit_price: number | null;
  retail_price: number | null;
  rating: number | null;
  quantity: number;
  number_of_boxes: number | null;
  in_favorites: boolean;
  has_variants: boolean | null;
  variants: IProductVariantPublic[] | null;
}

export interface IProductOwned extends IProductPublic {
  showcase_id: string | null;
  showcase: IShowcaseOwnedItem | null;
  geo_city_produced: string | null;
  shipment_time: string | null;
  weight: number | null;
  length: number | null;
  width: number | null;
  height: number | null;
  diameter: number | null;
  volume: number | null;
  values: string | null;
  publish_type: EPublishType | null;
  variants_raw: IProductVariantRaw[] | null;
  variants: IProductVariantOwned[] | null;
  selling_when_out_of_stock: boolean | null;
  start_shipping_future: boolean | null;
  start_shipping_future_at: string | null;
}

export interface IProductVariantPublic {
  id: string;
  unit_price: number | null;
  retail_price: number | null;
  quantity: number;
  vendor_code: string | null;
  weight: number | null;
  length: number | null;
  width: number | null;
  height: number | null;
  diameter: number | null;
  volume: number | null;
  size: string | null;
  color: string | null;
  material: string | null;
  other: string | null;
  is_primary: boolean;
  is_deleted: boolean;
  created_at: string;
}

interface IProductVariantOwned extends IProductVariantPublic {
  initial_id: string;
}

export interface IProductVariantPayloadItem {
  id: string;
  initial_id: string;
  unit_price: number | null;
  retail_price: number | null;
  quantity: number | null;
  vendor_code: string | null;
  weight: number | null;
  length: number | null;
  width: number | null;
  height: number | null;
  diameter: number | null;
  volume: number | null;
  size: string | null;
  color: string | null;
  material: string | null;
  other: string | null;
  is_deleted: boolean;
}
