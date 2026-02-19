import { FC, ReactNode } from 'react';

import { ProductCardWholesale } from '../cards/ProductCardWholesale';

interface IProps {
  className?: string;
  cardClassName?: string;
  products?: IProductWholesale[] | null;
  emptyText?: ReactNode;
  onFavoriteAdd?: (product: IProductWholesale) => void;
  linkGenerator?: (product: IProductWholesale) => string | null;
}

interface IProductWholesale {
  id: string | number;
  image?: string | null;
  name?: string | null;
  price?: string | number | null;
  manufacturerPrice?: string | number | null;
  inBoxCount?: string | number | null;
  original?: any;
}

export const ProductsWholesaleGrid: FC<IProps> = (props) => {
  const products = props.products;
  const emptyText = props.emptyText;
  const onFavoriteAdd = props.onFavoriteAdd;
  const linkGenerator = props.linkGenerator;
  const isEmpty = !products || !products.length;

  if (isEmpty && !emptyText) {
    return null;
  }

  return (
    <section
      className={
        'uix-products-wholesale-grid' +
        (props.className ? ' ' + props.className : '') +
        (isEmpty ? ' uix--empty' : '')
      }
    >
      {isEmpty ? (
        <div className="uix-products-wholesale-grid__empty-text">{emptyText}</div>
      ) : (
        products.map((p) => (
          <ProductCardWholesale
            key={p.id}
            className={props.cardClassName}
            image={p.image}
            name={p.name}
            price={p.price}
            manufacturerPrice={p.manufacturerPrice}
            inBoxCount={p.inBoxCount}
            href={linkGenerator ? linkGenerator(p) : null}
            onFavoriteClick={
              onFavoriteAdd
                ? () => {
                    onFavoriteAdd(p);
                  }
                : undefined
            }
          />
        ))
      )}
    </section>
  );
};
