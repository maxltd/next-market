import { IProductVariantPayloadItem, IProductVariantPublic } from '../model/types';

export const variantPropsToString = (
  params: Pick<IProductVariantPublic, 'size' | 'color' | 'material' | 'other'>,
  separator = ', '
) =>
  [params.size, params.color, params.material, params.other]
    .filter(Boolean)
    .map((v) => (v as string).replace(/ /g, '&nbsp;'))
    .join(separator);

export const getVariantMargin = (v: IProductVariantPublic | IProductVariantPayloadItem) => {
  if (v.unit_price === null || v.retail_price === null) {
    return null;
  }

  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 2
  }).format(v.retail_price / v.unit_price);
};
