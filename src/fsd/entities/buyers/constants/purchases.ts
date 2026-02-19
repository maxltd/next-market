import { ComboboxItem } from '@mantine/core';

import { IBuyerTotalMonthPurchaseSum, IBuyerTotalOnlinePurchases } from '../model/types';

export const TOTAL_MONTH_PURCHASE_SUM_OPTIONS: ComboboxItem[] = [
  { label: 'До 1 млн рублей', value: IBuyerTotalMonthPurchaseSum.less1M },
  { label: 'От 1  до 2 млн рублей', value: IBuyerTotalMonthPurchaseSum.from1Mto2M },
  { label: 'От 2 до 5 млн рублей', value: IBuyerTotalMonthPurchaseSum.from2Mto5M },
  { label: 'От 5 до 10 млн рублей', value: IBuyerTotalMonthPurchaseSum.from5Mto10M },
  { label: 'От 10 до 15 млн рублей', value: IBuyerTotalMonthPurchaseSum.from10Mto15M },
  { label: 'Свыше 20 млн рублей', value: IBuyerTotalMonthPurchaseSum.gt20M }
];

export const TOTAL_ONLINE_PURCHASES_OPTIONS: ComboboxItem[] = [
  { label: '0%', value: IBuyerTotalOnlinePurchases.percent0 },
  { label: '10-25%', value: IBuyerTotalOnlinePurchases.percent10to25 },
  { label: '25-50%', value: IBuyerTotalOnlinePurchases.percent25to50 },
  { label: '50-75%', value: IBuyerTotalOnlinePurchases.percent50to75 },
  { label: '75-100%', value: IBuyerTotalOnlinePurchases.percent75to100 }
];
