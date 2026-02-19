import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { BusinessCategoriesPage } from '@/fsd/pages/welcome/buyer/BusinessCategoriesPage';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  if (!session) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  store.dispatch(setAccessToken(session.access || null));
  store.dispatch(accountApi.endpoints.getCurrentAccount.initiate());
  store.dispatch(categoriesApi.endpoints.getBuyerBusinessCategories.initiate());

  await Promise.all([
    ...store.dispatch(accountApi.util.getRunningQueriesThunk()),
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk())
  ]);

  const result = accountApi.endpoints.getCurrentAccount.select()(store.getState());

  if (!result.data) {
    throw new Error('Fail loading profile');
  }

  const { user, accountBuyer } = result.data.data;

  if (user.type !== EUserType.buyer || !accountBuyer || accountBuyer.is_register_finished) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  return {
    props: { session }
  };
});

// Step 1
const Page: FC = () => (
  <>
    <Head>
      <title>На чем специализируется ваш бизнес?</title>
    </Head>

    <BusinessCategoriesPage />
  </>
);

export default Page;
