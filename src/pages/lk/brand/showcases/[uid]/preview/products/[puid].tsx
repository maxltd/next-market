import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { productsOwnedApi } from '@/fsd/entities/products/store/products-owned';
import { showcasesOwnedApi } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { PreviewProductPage } from '@/fsd/pages/lk/brand/showcases/PreviewProductPage';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);
  const uid = getQueryStringParam(ctx.params, 'uid');
  const puid = getQueryStringParam(ctx.params, 'puid');

  if (!session || !uid || !puid) {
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

  const productParams = { showcaseId: uid, productId: puid };

  store.dispatch(categoriesApi.endpoints.getPublicCategories.initiate());
  store.dispatch(showcasesOwnedApi.endpoints.getShowcase.initiate(uid));
  store.dispatch(productsOwnedApi.endpoints.getProductOfShowcase.initiate(productParams));

  await Promise.all([
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesOwnedApi.util.getRunningQueriesThunk()),
    ...store.dispatch(productsOwnedApi.util.getRunningQueriesThunk())
  ]);

  const state = store.getState();
  const showcaseData = showcasesOwnedApi.endpoints.getShowcase.select(uid)(state);
  const productData = productsOwnedApi.endpoints.getProductOfShowcase.select(productParams)(state);

  if (!showcaseData.data || !productData.data) {
    return { notFound: true };
  }

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Бренда - Превью товара</title>
    </Head>

    <PreviewProductPage />
  </>
);

export default Page;
