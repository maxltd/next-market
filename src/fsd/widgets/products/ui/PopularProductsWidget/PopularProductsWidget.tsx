import { plainToInstance } from 'class-transformer';
import { FC, useMemo, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { useGetPopularProductsQuery } from '@/fsd/entities/products/store/products-public';
import { ProductCardGuest } from '@/fsd/features/products';

import { RegistrationModal } from '../../../../pages/home/HomeGuestsDarkPage/modal/RegistrationModal';

import s from './PopularProductsWidget.module.scss';

export const PopularProductsWidget: FC = () => {
  const { data: popularProductsData } = useGetPopularProductsQuery();

  const [isBuyerModalVisible, setIsBuyerModalVisible] = useState(false);

  const popularProducts = useMemo(
    () =>
      popularProductsData
        ? popularProductsData.data.map((p) => plainToInstance(ProductPublicClass, p))
        : [],
    [popularProductsData]
  );

  return (
    <section className={s.section}>
      <h3 className={s.titleProducts}>Популярные товары</h3>

      <div className={s.productsSection}>
        {popularProducts.map((product) => (
          <ProductCardGuest
            key={product.id}
            product={product}
            className={s.product}
            onClick={() => setIsBuyerModalVisible(true)}
          />
        ))}
      </div>

      <RegistrationModal
        userType={EUserType.buyer}
        opened={isBuyerModalVisible}
        onClose={() => setIsBuyerModalVisible(false)}
      />
    </section>
  );
};
