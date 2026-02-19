import { ECategoryReferencedType } from '../../categories/model/types';

export enum IBuyerShopsCount {
  shop0 = 'shop0', // Нет магазина
  shop1 = 'shop1', // 1 магазин
  shop2 = 'shop2', // 2 магазина
  shop3to5 = 'shop3to5', // 3-5 магазинов
  shop5to10 = 'shop5to10', // 5-10 магазинов
  shop10to25 = 'shop10to25', // 10-25 магазинов
  shop25to50 = 'shop25to50', // 25-50 магазинов
  shopGt50 = 'shopGt50' // 50+ магазинов
}

export enum IBuyerTotalMonthPurchaseSum {
  less1M = 'less1M', // До 1 млн рублей
  from1Mto2M = 'from1Mto2M', // От 1 до 2 млн рублей
  from2Mto5M = 'from2Mto5M', // От 2 до 5 млн рублей
  from5Mto10M = 'from5Mto10M', // От 5 до 10 млн рублей
  from10Mto15M = 'from10Mto15M', // От 10 до 15 млн рублей
  gt20M = 'gt20M' // Свыше 20 млн рублей
}

export enum IBuyerTotalOnlinePurchases {
  percent0 = 'percent0', // 0%
  percent10to25 = 'percent10to25', // 10-25%
  percent25to50 = 'percent25to50', // 25-50%
  percent50to75 = 'percent50to75', // 50-75%
  percent75to100 = 'percent75to100' // 75-100%
}

export enum IBuyerMsrpRange {
  LOW = 'LOW', // ₽
  MEDIUM = 'MEDIUM', // ₽₽
  HIGH = 'HIGH' // ₽₽₽
}

export interface IBuyerAccountCategory {
  id: string;
  title: string;
  slug: string;
  image: string | null;
  category_type: ECategoryReferencedType;
}

export interface IBuyerAccount {
  id: string;
  edo_company_id: string | null;
  company_title: string | null;
  city: string | null;
  name: string | null;
  surname: string | null;
  phone: string | null;
  email: string | null;
  site: string | null;
  company_inn: string | null;
  company_name: string | null;
  company_legal_address: string | null;
  company_use_edo: boolean | null;
  delivery_postal_code: string | null;
  delivery_city: string | null;
  delivery_address: string | null;
  delivery_address_comment: string | null;
  offline_shops_count: IBuyerShopsCount | null;
  online_shops_count: IBuyerShopsCount | null;
  total_month_purchase_sum: IBuyerTotalMonthPurchaseSum | null;
  total_online_purchases: IBuyerTotalOnlinePurchases | null;
  register_step: number | null;
  is_register_finished: boolean | null;
  is_accepted: boolean | null;
  is_email_notify_new_brands: boolean | null;
  is_email_notify_followed_brands: boolean | null;
  is_email_notify_notifications: boolean | null;
  is_email_notify_recommendations: boolean | null;
  is_email_notify_promotions: boolean | null;
  is_email_notify_brands_communications: boolean | null;
}

export interface IBuyerAccountPublic {
  company_title: string | null;
  site: string | null;
  company_name: string | null;
}
