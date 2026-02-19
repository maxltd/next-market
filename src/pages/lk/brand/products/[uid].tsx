import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { checkCurrentAccountStatus } from '@/fsd/entities/brands/utils/state';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { productsOwnedApi } from '@/fsd/entities/products/store/products-owned';
import { showcasesOwnedApi } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { ProductFormPage } from '@/fsd/pages/lk/brand/products/ProductFormPage';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import { getQueryStringParam } from '@/uix/utils/router';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);
  const uid = getQueryStringParam(ctx.params, 'uid');

  if (!session || !uid) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  store.dispatch(setAccessToken(session.access || null));
  store.dispatch(accountApi.endpoints.getCurrentAccount.initiate());

  await Promise.all(store.dispatch(accountApi.util.getRunningQueriesThunk()));

  const result = accountApi.endpoints.getCurrentAccount.select()(store.getState());
  const destination = checkCurrentAccountStatus(result.data);

  if (destination) {
    return {
      redirect: {
        destination,
        permanent: false
      }
    };
  }

  store.dispatch(productsOwnedApi.endpoints.getProduct.initiate(uid));
  store.dispatch(categoriesApi.endpoints.getPublicCategories.initiate());
  store.dispatch(showcasesOwnedApi.endpoints.getShowcases.initiate());

  await Promise.all([
    ...store.dispatch(productsOwnedApi.util.getRunningQueriesThunk()),
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesOwnedApi.util.getRunningQueriesThunk())
  ]);

  const product = productsOwnedApi.endpoints.getProduct.select(uid)(store.getState());

  if (!product) {
    return { notFound: true };
  }

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Бренда - Редактирование товара</title>
    </Head>

    <ProductFormPage />
  </>
);

export default Page;
