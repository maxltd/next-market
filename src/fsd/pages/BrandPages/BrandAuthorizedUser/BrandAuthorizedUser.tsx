import { plainToInstance } from 'class-transformer';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useMemo, useState } from 'react';

import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { useGetProductsOfShowcaseQuery } from '@/fsd/entities/products/store/products-public';
import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { RightArrowIcon } from '@/fsd/shared/assets/icons/RightArrowIcon';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { ProductsVariantsForOrderWidget } from '@/fsd/widgets/products';
import { Button } from '@/uix/components/buttons';

import { Basket } from '../components/Basket/Basket';
import { BrandInfoSection } from '../components/BrandInfoSection/BrandInfoSection';
import { CardProductSection } from '../components/CardProductSection/CardProductSection';
import { CategoriesFilter } from '../components/CategoriesFilter/CategoriesFilter';
import { HeadBrand } from '../components/HeadBrand/HeadBrand';
import { ProductListHeader } from '../components/ProductListHeader/ProductListHeader';
import { Reviews } from '../components/Reviews/Reviews';

import s from './BrandAuthorizedUser.module.scss';

export const BrandAuthorizedUser: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid });
  const { data: productsData } = useGetProductsOfShowcaseQuery(uid || '', { skip: !uid });
  const [contentType, setContentType] = useState<'products' | 'orders'>('products');

  const showcase = showcaseData ? showcaseData.data.showcase : null;
  const brandAccount = showcaseData ? showcaseData.data.brandAccount : null;

  const products = useMemo(
    () =>
      productsData ? productsData.data.map((p) => plainToInstance(ProductPublicClass, p)) : [],
    [productsData]
  );

  return (
    <CommonGuestLayout>
      <div className={s.mainWrapper}>
        <div className={s.container}>
          <nav className={s.breadcrumb}>
            <Link href="/">
              <Text>Главная</Text>
            </Link>

            <RightArrowIcon />

            <Link className={s.linkDisable} href="/">
              <Text>Название бренда</Text>
            </Link>
          </nav>

          {!!showcase && !!brandAccount && (
            <HeadBrand showcase={showcase} brandAccount={brandAccount} />
          )}

          <div className={s.contentWrapper}>
            <CategoriesFilter showcase={showcase} />

            <div className={s.content}>
              <div className={s.links}>
                <Button
                  className={contentType === 'products' ? s.active : s.link}
                  onClick={() => setContentType('products')}
                >
                  <Text>Товары</Text>
                </Button>

                <Button
                  className={contentType === 'orders' ? s.active : s.link}
                  onClick={() => setContentType('orders')}
                >
                  <Text> Список для заказов</Text>
                </Button>
              </div>

              {contentType === 'products' && (
                <div>
                  {false && <ProductListHeader />}

                  <CardProductSection products={products} />

                  {false && <BrandInfoSection />}

                  {false && <Reviews />}
                </div>
              )}

              {contentType === 'orders' && (
                <div>
                  <ProductsVariantsForOrderWidget products={products} />

                  {false && <Reviews />}
                </div>
              )}
            </div>
          </div>
        </div>

        <Basket showcase={showcase} />
      </div>
    </CommonGuestLayout>
  );
};
