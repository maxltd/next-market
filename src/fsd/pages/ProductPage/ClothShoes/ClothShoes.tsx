import { plainToInstance } from 'class-transformer';
import { useRouter } from 'next/router';
import { FC, useMemo } from 'react';

import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { useGetProductOfShowcaseQuery } from '@/fsd/entities/products/store/products-public';
import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';

import { ProductShowcaseDetails } from '../components/ProductShowcaseDetails';
import { RecentlyViewedProducts } from '../components/RecentlyViewedProducts/RecentlyViewedProducts';
import { SectionOfRecently } from '../components/SectionOfRecently';
import { SimilarProducts } from '../components/SimilarProducts/SimilarProducts';
import { InfoProductSectionClothShoes } from '../components/lib/InfoProductSectionClothShoes/InfoProductSectionClothShoes';

export const ClothShoes: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid');
  const puid = getQueryStringParam(router.query, 'puid');

  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid });
  const { data: categoriesData } = useGetPublicCategoriesQuery();
  const { data: productData } = useGetProductOfShowcaseQuery(
    {
      showcaseId: uid || '',
      productId: puid || ''
    },
    { skip: !puid || !uid }
  );

  const product = useMemo(
    () => (productData ? plainToInstance(ProductPublicClass, productData.data) : null),
    [productData]
  );

  const showcase = showcaseData ? showcaseData.data.showcase : null;
  const brandAccount = showcaseData ? showcaseData.data.brandAccount : null;

  return (
    <CommonGuestLayout>
      {showcase && brandAccount && product && (
        <InfoProductSectionClothShoes
          showcase={showcase}
          brandAccount={brandAccount}
          product={product}
          categories={categoriesData && categoriesData.data ? categoriesData.data : []}
        />
      )}

      {showcase && <ProductShowcaseDetails showcase={showcase} />}

      <SimilarProducts />

      {false && (
        <>
          <SectionOfRecently />

          <RecentlyViewedProducts />
        </>
      )}
    </CommonGuestLayout>
  );
};
