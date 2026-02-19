import { ComboboxItem } from '@mantine/core';

import { IBuyerShopsCount } from '../model/types';

export const OFFLINE_SHOPS_COUNT_OPTIONS: ComboboxItem[] = [
  { label: 'Нет физического магазина', value: IBuyerShopsCount.shop0 },
  { label: '1 физический магазин', value: IBuyerShopsCount.shop1 },
  { label: '2 физических магазина', value: IBuyerShopsCount.shop2 },
  { label: '3-5 физических магазинов', value: IBuyerShopsCount.shop3to5 },
  { label: '5-10 физических магазинов', value: IBuyerShopsCount.shop5to10 },
  { label: '10-25 физических магазинов', value: IBuyerShopsCount.shop10to25 },
  { label: '25-50 физических магазинов', value: IBuyerShopsCount.shop25to50 },
  { label: '50+ физических магазинов', value: IBuyerShopsCount.shopGt50 }
];

export const ONLINE_SHOPS_COUNT_OPTIONS: ComboboxItem[] = [
  { label: 'Нет интернет магазина', value: IBuyerShopsCount.shop0 },
  { label: '1 интернет магазин', value: IBuyerShopsCount.shop1 },
  { label: '2 интернет магазина', value: IBuyerShopsCount.shop2 },
  { label: '3-5 интернет магазинов', value: IBuyerShopsCount.shop3to5 },
  { label: '5-10 интернет магазинов', value: IBuyerShopsCount.shop5to10 },
  { label: '10-25 интернет магазинов', value: IBuyerShopsCount.shop10to25 },
  { label: '25-50 интернет магазинов', value: IBuyerShopsCount.shop25to50 },
  { label: '50+ интернет магазинов', value: IBuyerShopsCount.shopGt50 }
];
