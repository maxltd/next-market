import { TFile } from '@/uix/types/files';
import { IShowcaseShort } from './showcases';

export interface ICartProduct {
  id: string;
  showcase_id: string;
  product_variant_id: string;
  product_id: string;
  title: string | null;
  size: string | null;
  color: string | null;
  material: string | null;
  other: string | null;
  main_photo_file: TFile | null;
  quantity: number;
  unit_price: number | null;
  is_in_favorites: boolean;
}

export interface ICartShowcase {
  id: string;
  shop_name: string;
  logo_file: TFile | null;
  total_sum: number;
  min_order_sum: number;
  products: ICartProduct[];
}

export interface ICart {
  id: string;
  delivery_sum: number;
  checkout_showcases: string[];
  showcases: ICartShowcase[];
}

export interface ICartShort {
  id: string;
  delivery_sum: number;
  showcases: IShowcaseShort[];
}
