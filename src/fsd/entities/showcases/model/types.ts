import { TFile } from '@/uix/types/files';

export enum EShowcaseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  WAITING_APPROVE = 'waiting-approve'
}

interface IShowcaseCertificateItem {
  id: string;
  certificate_type: string;
  certificate: TFile;
  number: string;
  valid_from: string;
  valid_to: string;
  all_products: boolean;
}

export interface IShowcasePublic {
  id: string;
  logo_file: TFile | null;
  banner_file: TFile | null;
  miniature_file: TFile | null;
  shop_name: string | null;
  description: string | null;
  short_brand_description: string | null;
  gallery: TFile[] | null;
  min_order_sum: number | null;
  published_products_count: number | null;
}

export interface IShowcaseShortItem {
  id: string;
  shop_name: string | null;
}

export interface IShowcasePreview {
  id: string;
  shop_name: string | null;
  logo_file: TFile | null;
}

export interface IShowcaseOwnedItem {
  id: string;
  logo_file: TFile | null;
  banner_file: TFile | null;
  miniature_file: TFile | null;
  shop_name: string | null;
  description: string | null;
  short_brand_description: string | null;
  certificates: IShowcaseCertificateItem[] | null;
  gallery: TFile[] | null;
  in_promotions: boolean | null;
  min_order_sum: number | null;
  published_products_count: number | null;
  status: EShowcaseStatus;
}
