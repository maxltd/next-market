import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { edoApi } from '@/fsd/entities/edo/store';
import { CompanyDetailsPage } from '@/fsd/pages/welcome/buyer/CompanyDetailsPage';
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
  store.dispatch(edoApi.endpoints.getEdoCompanies.initiate());

  await Promise.all([
    ...store.dispatch(accountApi.util.getRunningQueriesThunk()),
    ...store.dispatch(edoApi.util.getRunningQueriesThunk())
  ]);

  const result = accountApi.endpoints.getCurrentAccount.select()(store.getState());

  if (!result.data) {
    throw new Error('Fail loading profile');
  }

  const { user, accountBuyer, categoriesBuyer } = result.data.data;

  if (user.type !== EUserType.buyer || !accountBuyer || accountBuyer.is_register_finished) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  if (!categoriesBuyer.length) {
    return {
      redirect: {
        destination: '/welcome/buyer/business-categories',
        permanent: false
      }
    };
  }

  if (!accountBuyer.offline_shops_count || !accountBuyer.online_shops_count) {
    return {
      redirect: {
        destination: '/welcome/buyer/shops',
        permanent: false
      }
    };
  }

  if (!accountBuyer.total_month_purchase_sum || !accountBuyer.total_online_purchases) {
    return {
      redirect: {
        destination: '/welcome/buyer/purchases',
        permanent: false
      }
    };
  }

  if (!accountBuyer.name || !accountBuyer.surname || !accountBuyer.phone || !accountBuyer.email) {
    return {
      redirect: {
        destination: '/welcome/buyer/about',
        permanent: false
      }
    };
  }

  return {
    props: { session }
  };
});

// Step 5
const Page: FC = () => (
  <>
    <Head>
      <title>Детали по вашей компании</title>
    </Head>

    <CompanyDetailsPage />
  </>
);

export default Page;
