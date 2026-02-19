import { FC } from 'react';

import { variantPropsToString } from '@/fsd/entities/products/helpers/variants';
import { IProductVariantPublic } from '@/fsd/entities/products/model/types';
import { Tooltip } from '@/fsd/widgets/common/Tooltip';
import { CircleCheckFilledIcon } from '@/uix/icons/CircleCheckFilledIcon';
import { CircleXFilledIcon } from '@/uix/icons/CircleXFilledIcon';
import { formatPriceSimple } from '@/uix/utils/formatters';

type TProps = {
  variants: IProductVariantPublic[];
};

export const ProductVariantsTable: FC<TProps> = ({ variants }) => {
  return (
    <div className="widget-product-variants-table">
      <table className="widget-product-variants-table__table">
        <thead className="widget-product-variants-table__head">
          <tr>
            <th className="widget-product-variants-table__head-col-variant">Вариант</th>

            <th className="widget-product-variants-table__head-col-count">Кол-во</th>

            <th className="widget-product-variants-table__head-col-unit-price">Цена, руб.</th>

            <th className="widget-product-variants-table__head-col-retail-price">
              <div className="widget-product-variants-table__head-col-retail-price-inner">
                <span>РРЦ, руб.</span>

                <Tooltip text="Рекомендуемая розничная цена" />
              </div>
            </th>

            <th className="widget-product-variants-table__head-col-warehouse">Cклад</th>
          </tr>
        </thead>

        <tbody className="widget-product-variants-table__body">
          {variants.map((variant) => (
            <tr
              key={variant.id}
              className={
                'widget-product-variants-table__body-row' +
                (!variant.quantity ? ' empty-warehouse' : '')
              }
            >
              <td
                dangerouslySetInnerHTML={{ __html: variantPropsToString(variant, ' - ') }}
                className="widget-product-variants-table__body-col-variant"
              />

              <td></td>

              <td className="widget-product-variants-table__body-col-unit-price">
                {formatPriceSimple(variant.unit_price)}
              </td>

              <td>{formatPriceSimple(variant.retail_price)}</td>

              <td className="widget-product-variants-table__body-col-warehouse">
                {variant.quantity ? <CircleCheckFilledIcon /> : <CircleXFilledIcon />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
