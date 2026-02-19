import { plainToInstance } from 'class-transformer';
import { useRouter } from 'next/router';
import { FC, useMemo } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { useGetProductOfShowcaseQuery } from '@/fsd/entities/products/store/products-owned';
import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { InfoProductSectionClothShoes } from '@/fsd/pages/ProductPage/components/lib/InfoProductSectionClothShoes/InfoProductSectionClothShoes';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';

import s from './PreviewProductPage.module.scss';

const emptyCategories: ICategory[] = [];

export const PreviewProductPage: FC = () => {
  const router = useRouter();
  const { accountBrand, isAuthorized } = useCurrentAccount();

  const uid = getQueryStringParam(router.query, 'uid');
  const puid = getQueryStringParam(router.query, 'puid');

  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid || !isAuthorized });
  const { data: categoriesData } = useGetPublicCategoriesQuery();
  const { data: productData } = useGetProductOfShowcaseQuery(
    {
      showcaseId: uid || '',
      productId: puid || ''
    },
    { skip: !uid || !puid || !isAuthorized }
  );

  const showcase = showcaseData && showcaseData.data ? showcaseData.data : null;
  const categories = categoriesData && categoriesData.data ? categoriesData.data : emptyCategories;

  const product = useMemo(
    () => (productData ? plainToInstance(ProductPublicClass, productData.data) : null),
    [productData]
  );

  return (
    <CommonGuestLayout>
      <p className={s.alert}>
        В настоящее время ваша витрина находится в стадии разработки. Покупатели не могут посещать
        ее или совершать покупки.
      </p>

      {showcase && accountBrand && product && (
        <InfoProductSectionClothShoes
          showcase={showcase}
          brandAccount={accountBrand}
          product={product}
          categories={categories}
          isDemoMode
        />
      )}
    </CommonGuestLayout>
  );
};
