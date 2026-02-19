import { useDebouncedValue } from '@mantine/hooks';
import { FC, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import {
  useAddProductToFavoritesMutation,
  useDeleteProductFromFavoritesMutation
} from '@/fsd/entities/favorites/store/favorites.api';
import { ICartShowcase } from '@/fsd/entities/orders/model/cart';
import {
  cartApi,
  useDeleteProductFromCartMutation,
  useDeleteProductsOfShowcaseFromCartMutation,
  useEditProductsInCartMutation
} from '@/fsd/entities/orders/store/cart.api';

import { CardContent } from '../CardContent/CardContent';
import { CardFooter } from '../CardFooter/CardFooter';
import { CardHeading } from '../CardHeading/CardHeading';

import s from './CartProductCard.module.scss';

interface IProps {
  showcase: ICartShowcase;
  onCheckout?: () => void;
}

export const CartProductCard: FC<IProps> = ({ showcase, onCheckout }) => {
  const dispatch = useDispatch();
  const [editProductsInCart] = useEditProductsInCartMutation();
  const [deleteProductsOfShowcaseFromCart] = useDeleteProductsOfShowcaseFromCartMutation();
  const [deleteProductFromCart] = useDeleteProductFromCartMutation();
  const [addProductToFavorites] = useAddProductToFavoritesMutation();
  const [deleteProductFromFavorites] = useDeleteProductFromFavoritesMutation();

  const [storedQuantity, setStoredQuantity] = useState<Record<string, number> | null>(null);

  const [storedQuantityDebounced] = useDebouncedValue(storedQuantity, 500);

  useEffect(() => {
    if (storedQuantityDebounced && storedQuantity) {
      editProductsInCart({
        products: Object.entries(storedQuantityDebounced).map(([product_variant_id, quantity]) => ({
          product_variant_id,
          quantity
        }))
      })
        .unwrap()
        .then(() => {
          setStoredQuantity(null);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editProductsInCart, storedQuantityDebounced]);

  return (
    <div className={s.item}>
      <CardHeading
        showcase={showcase}
        onDelete={() => {
          deleteProductsOfShowcaseFromCart(showcase.id);
        }}
        onCheckout={onCheckout}
      />

      {showcase.products.map((product) => (
        <CardContent
          key={product.id}
          showcase={showcase}
          product={product}
          onQuantityChange={(quantity) => {
            setStoredQuantity((q) => ({ ...q, [product.product_variant_id]: quantity }));
          }}
          onDelete={() => {
            deleteProductFromCart(product.product_variant_id);
          }}
          onFavoriteChange={() => {
            const promise = product.is_in_favorites
              ? deleteProductFromFavorites(product.product_id)
              : addProductToFavorites(product.product_id);

            promise.unwrap().then(() => {
              dispatch(cartApi.util.invalidateTags([{ type: 'Cart' }]));
            });
          }}
        />
      ))}

      <CardFooter showcase={showcase} />
    </div>
  );
};
