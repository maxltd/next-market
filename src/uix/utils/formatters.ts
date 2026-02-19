import { extractNumber } from './numbers';

export const formatPriceSimple = (v?: string | number | null) => {
  const value = extractNumber(v);

  if (value === null) {
    return null;
  }

  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(value);
};
