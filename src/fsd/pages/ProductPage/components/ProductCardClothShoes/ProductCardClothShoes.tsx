import { ComboboxItem } from '@mantine/core';
import clsx from 'clsx';
import Link from 'next/link';
import { FC, useCallback, useMemo, useState } from 'react';

import {
  useAddProductToFavoritesMutation,
  useDeleteProductFromFavoritesMutation
} from '@/fsd/entities/favorites/store/favorites.api';
import { ICartProductRequest } from '@/fsd/entities/orders/model/cart.http';
import { useAddProductsToCartMutation } from '@/fsd/entities/orders/store/cart.api';
import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { CheckMark } from '@/fsd/shared/assets/icons/CheckMark';
import { Select } from '@/fsd/shared/ui';
import { ButtonFavorite } from '@/fsd/shared/ui/ButtonFavorite';
import { Rating } from '@/fsd/shared/ui/Rating';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';
import { formatPriceSimple } from '@/uix/utils/formatters';

import { ProductTable } from './ProductTable';
import { ProductWithoutVariant } from './ProductWithoutVariant';

import { productsPublicApi } from '@/fsd/entities/products/store/products-public';
import { useDispatch } from 'react-redux';
import s from './ProductCardClothShoes.module.scss';

type TSizeCount = Record<string, number>;

interface IProps {
  showcase: IShowcasePublic;
  product: ProductPublicClass;
  isDemoMode?: boolean;
  className?: string;
}

export const ProductCardClothShoes: FC<IProps> = ({ showcase, product, isDemoMode, className }) => {
  const dispatch = useDispatch();
  const [addProductsToCart] = useAddProductsToCartMutation();
  const [addProductToFavorites] = useAddProductToFavoritesMutation();
  const [deleteProductFromFavorites] = useDeleteProductFromFavoritesMutation();

  const [reservedProductVariants, setReservedProductVariants] = useState<TSizeCount>({});
  const [singleVariantQuantity, setSingleVariantQuantity] = useState('0');

  const totalPrice = useMemo(() => {
    let sum = 0;

    Object.entries(reservedProductVariants).forEach(([id, quantity]) => {
      const variant = product.variants?.find((v) => v.id === id);

      if (variant && variant.unit_price) {
        sum += variant.unit_price * quantity;
      }
    });

    return sum;
  }, [reservedProductVariants, product]);

  const singleVariantQuantityOptions = useMemo(() => {
    const options: ComboboxItem[] = [];

    if (!product.has_variants) {
      const quantity = product.getVariants()[0].quantity || 0;
      const quantityInBox = Math.max(product.number_of_boxes || 1, 1);

      for (let i = 0; i <= quantity; ++i) {
        options.push({ label: `${i * quantityInBox} шт.`, value: i + '' });
      }
    }

    return options;
  }, [product]);

  const handleAddProductsToCart = useCallback(() => {
    const products: ICartProductRequest[] = Object.entries(reservedProductVariants).map(
      ([product_variant_id, quantity]) => ({
        product_variant_id,
        quantity
      })
    );
    if (products.length) {
      addProductsToCart({ products })
        .unwrap()
        .then(() => {
          setReservedProductVariants({});
          setSingleVariantQuantity('0');
        });
    }
  }, [reservedProductVariants, addProductsToCart]);

  const handleSingleVariantQuantity = useCallback(
    (quantity: string | null) => {
      const variant = product.getVariants()[0];

      setSingleVariantQuantity(quantity || '0');

      setReservedProductVariants((reserved) => {
        if (quantity) {
          reserved[variant.id] = Number(quantity);
        } else {
          delete reserved[variant.id];
        }

        return { ...reserved };
      });
    },
    [product]
  );

  return (
    <div className={clsx(s.section, className)}>
      <div className={s.productHeading}>
        <div className={s.wrapperBrand}>
          <Link href={`/brands/${showcase.id}`} className={s.brandName}>
            {showcase.shop_name}
          </Link>

          <p>X, руб минимум</p>
        </div>

        <Rating readOnly />
      </div>

      <div>
        <Title className={s.header} type="h4">
          {product.title}
        </Title>

        {product.has_variants ? (
          <ProductTable
            count={reservedProductVariants}
            product={product}
            setCount={setReservedProductVariants}
          />
        ) : (
          <ProductWithoutVariant product={product} />
        )}

        <div className={s.wrapperToOrder}>
          <CheckMark />

          <p>Доступен к заказу</p>
        </div>

        <p className={s.delivery}>примерный срок доставки: 4-7 дней</p>
      </div>

      {!isDemoMode && (
        <div className={s.btnForm}>
          <div className={s.btnWrapper}>
            <div className={s.btnRow}>
              {!product.has_variants && (
                <Select
                  data={singleVariantQuantityOptions}
                  value={singleVariantQuantity}
                  boldArrow
                  onChange={handleSingleVariantQuantity}
                />
              )}

              <Button
                onClick={handleAddProductsToCart}
                preset={totalPrice ? 'thirdly' : 'thirdlyDisabled'}
                className="green-bg"
              >
                <p>Добавить в корзину</p>

                <span>{formatPriceSimple(totalPrice)} руб</span>
              </Button>
            </div>

            <div className={s.btnFavorites__wrapper}>
              <ButtonFavorite
                isFavorite={product.in_favorites}
                onClick={() =>
                  (product.in_favorites
                    ? deleteProductFromFavorites(product.id)
                    : addProductToFavorites(product.id)
                  )
                    .unwrap()
                    .then(() =>
                      dispatch(productsPublicApi.util.invalidateTags([{ type: 'Product' }]))
                    )
                }
                type="button"
              />

              <Button
                element="a"
                preset="secondary"
                href={`/lk/buyer/inbox?threadWith=${showcase.id}`}
              >
                СВЯЗАТЬСЯ
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
