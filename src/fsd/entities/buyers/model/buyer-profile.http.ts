import {
  IBuyerMsrpRange,
  IBuyerShopsCount,
  IBuyerTotalMonthPurchaseSum,
  IBuyerTotalOnlinePurchases
} from './types';

export interface IEmailSettingsRequest {
  is_email_notify_new_brands?: boolean | null;
  is_email_notify_followed_brands?: boolean | null;
  is_email_notify_notifications?: boolean | null;
  is_email_notify_recommendations?: boolean | null;
  is_email_notify_promotions?: boolean | null;
  is_email_notify_brands_communications?: boolean | null;
}

export interface IBuyerCompanyRequest {
  company_name?: string | null;
  company_title?: string | null;
  company_inn?: string | null;
  company_ogrn?: string | null;
  nds_number?: string | null;
  without_nds?: boolean | null;
  checking_account?: string | null;
  bank_bik?: string | null;
  email_company?: string | null;
  email_accounting?: string | null;
  phone_company?: string | null;
  phone_company_second?: string | null;
  country_id?: string | null;
  city?: string | null;
  postcode?: string | null;
  street?: string | null;
  house_number?: string | null;
  site?: string | null;
  vk_link?: string | null;
  tg_link?: string | null;
  year_start_of_business?: string | null;
  business_categories_ids?: string[] | null;
  is_shop_just_opening?: boolean | null;
  offline_shops_count?: IBuyerShopsCount | null;
  online_shops_count?: IBuyerShopsCount | null;
  msrp_range?: IBuyerMsrpRange | null;
  total_month_purchase_sum?: IBuyerTotalMonthPurchaseSum | null;
  total_online_purchases?: IBuyerTotalOnlinePurchases | null;
}

export interface IBuyerAccountRequest {
  name?: string | null;
  surname?: string | null;
  phone?: string | null;
  account_tg_link?: string | null;
}
