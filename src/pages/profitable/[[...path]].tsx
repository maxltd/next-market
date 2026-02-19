import { getServerSession } from 'next-auth';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { showcasesPublicApi } from '@/fsd/entities/showcases/store/showcases-public-api';
import { CategoryPage } from '@/fsd/pages/categories/CategoryPage';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { wrapper } from '@/fsd/shared/redux/store';

import { authOptions } from '../api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  const pathChunks = [
    'profitable',
    ...(ctx.params && ctx.params.path instanceof Array ? ctx.params.path : [])
  ]
    .filter((c) => typeof c === 'string')
    .map((c) => c.trim())
    .filter(Boolean);

  store.dispatch(categoriesApi.endpoints.getPublicCategories.initiate());
  store.dispatch(categoriesApi.endpoints.getCategoriesMeta.initiate(pathChunks));
  store.dispatch(showcasesPublicApi.endpoints.getShowcasesForCategories.initiate(pathChunks));

  await Promise.all([
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesPublicApi.util.getRunningQueriesThunk())
  ]);

  const categories = categoriesApi.endpoints.getCategoriesMeta.select(pathChunks)(store.getState());

  if (!categories.data?.data.allFound) {
    return { notFound: true };
  }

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

  return {
    props: { session }
  };
});

const Page: FC = () => <CategoryPage />;

export default Page;
