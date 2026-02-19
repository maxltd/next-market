import { TFile } from '@/uix/types/files';

import { ECategoryReferencedType } from '../../categories/model/types';

export enum ERangeSaleCountries {
  countries1 = 'countries-1',
  countries2 = 'countries-2',
  countries3 = 'countries-3',
  countries4 = 'countries-4',
  countries5 = 'countries-5',
  countriesMoreThan5 = 'countries-more-than-5'
}

export enum ERetailersCount {
  from1to5 = 'from-1-to-5',
  from5to25 = 'from-5-to-25',
  from25to50 = 'from-25-to-50',
  from50to100 = 'from-50-to-100',
  from100to250 = 'from-100-to-250',
  from250to500 = 'from-250-to-500',
  moreThan500 = 'more-than-500'
}

export enum EAnnualTurnoverAvg {
  starter = 'starter',
  less500k = 'less-500k',
  from500kTo1m = '500k-1m',
  from1mTo5m = '1m-5m',
  from5mTo10m = '5m-10m',
  from10mTo50m = '10m-50m',
  moreThan50m = 'more-than-50m'
}

export interface IBrandAccountCategory {
  id: string;
  title: string;
  slug: string;
  image: string | null;
  category_type: ECategoryReferencedType;
}

export enum EDeliveryDispatchTime {
  oneDay = '1',
  from1to3days = '1-3',
  from3to6days = '3-6',
  from4to8days = '4-8',
  from6to14days = '6-14',
  from14to21days = '14-21',
  from28to35days = '28-35',
  from42to56days = '42-56'
}

export enum EDeliveryPreferredLabelSize {
  A4 = 'A4',
  A6 = 'A6'
}

export interface IBrandAccountPublic {
  company_title: string | null;
  city: string | null;
  delivery_dispatch_time: EDeliveryDispatchTime | null;
}

export interface IBrandAccountOwned extends IBrandAccountPublic {
  edo_company_id: string | null;
  last_contract_file_id: string | null;
  name: string | null;
  surname: string | null;
  phone: string | null;
  email: string | null;
  site: string | null;
  company_inn: string | null;
  company_name: string | null;
  company_legal_address: string | null;
  company_use_edo: boolean | null;
  address_same_as_legal: boolean | null;
  address_postal_code: string | null;
  address_city: string | null;
  delivery_address: string | null;
  delivery_address_comment: string | null;
  range_sale_countries: ERangeSaleCountries | null;
  retailers_current_count: ERetailersCount | null;
  annual_turnover_btb_avg: EAnnualTurnoverAvg | null;
  annual_turnover_btc_avg: EAnnualTurnoverAvg | null;
  register_step: number | null;
  is_register_finished: boolean | null;
  is_accepted: boolean | null;
  is_contract_signed: boolean | null;
  is_products_added: boolean | null;
  is_showcase_ready: boolean | null;
  is_showcase_published: boolean | null;
  is_delivery_information_exists: boolean | null;
  is_bank_details_added: boolean | null;
  is_contract_accepted: boolean | null;
  email_for_accounting: string | null;
  min_order_sum: number | null;
  margin_avg: number | null;
  delivery_dispatch_time: EDeliveryDispatchTime | null;
  delivery_preferred_label_size: EDeliveryPreferredLabelSize | null;
  delivery_packing_list_logo_file: TFile | null;
  delivery_packing_list_image_file: TFile | null;
}
