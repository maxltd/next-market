import clsx from 'clsx';
import { FC } from 'react';

import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';

import s from './ProductWithoutVariant.module.scss';

interface IProps {
  className?: string;
  product: ProductPublicClass;
}

export const ProductWithoutVariant: FC<IProps> = ({ className, product }) => {
  return (
    <div className={clsx(s.wrapper, className)}>
      <h2 className={s.price}>{product.getUnitPrice(true)} руб</h2>

      <p className={s.sale}>10% скидка при заказе на сумму - X, руб</p>

      <p className={s.retailPrice}>
        Рекомендуемая производителем розничная цена - {product.getRetailPrice(true)}, руб
      </p>

      <p className={s.margin}>Коэф. маржинальности - {product.getMargin(true)}</p>
    </div>
  );
};
