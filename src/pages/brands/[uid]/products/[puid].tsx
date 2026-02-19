import { getServerSession } from 'next-auth';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { productsPublicApi } from '@/fsd/entities/products/store/products-public';
import { showcasesPublicApi } from '@/fsd/entities/showcases/store/showcases-public-api';
import { ClothShoes } from '@/fsd/pages/ProductPage/ClothShoes/ClothShoes';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import Head from 'next/head';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const uid = getQueryStringParam(ctx.params, 'uid');
  const puid = getQueryStringParam(ctx.params, 'puid');

  if (!uid || !puid) {
    return { notFound: true };
  }

  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  if (session) {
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
  }

  const productParams = { showcaseId: uid, productId: puid };

  store.dispatch(categoriesApi.endpoints.getPublicCategories.initiate());
  store.dispatch(showcasesPublicApi.endpoints.getShowcase.initiate(uid));
  store.dispatch(productsPublicApi.endpoints.getProductOfShowcase.initiate(productParams));

  await Promise.all([
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesPublicApi.util.getRunningQueriesThunk()),
    ...store.dispatch(productsPublicApi.util.getRunningQueriesThunk())
  ]);

  const state = store.getState();
  const showcaseData = showcasesPublicApi.endpoints.getShowcase.select(uid)(state);
  const productData = productsPublicApi.endpoints.getProductOfShowcase.select(productParams)(state);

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
      <title>THE MONO</title>
    </Head>

    <ClothShoes />
  </>
);

export default Page;
