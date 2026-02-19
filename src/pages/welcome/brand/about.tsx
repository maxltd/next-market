import { getServerSession } from 'next-auth';
import { FC } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { AboutPage } from '@/fsd/pages/welcome/brand/AboutPage';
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

  await Promise.all([...store.dispatch(accountApi.util.getRunningQueriesThunk())]);

  const result = accountApi.endpoints.getCurrentAccount.select()(store.getState());

  if (!result.data) {
    throw new Error('Fail loading profile');
  }

  const { user, accountBrand, categoriesBrand } = result.data.data;

  if (user.type !== EUserType.brand || !accountBrand || accountBrand.is_register_finished) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  if (!categoriesBrand?.length) {
    return {
      redirect: {
        destination: '/welcome/brand/business-categories',
        permanent: false
      }
    };
  }

  if (!accountBrand.range_sale_countries || !accountBrand.retailers_current_count) {
    return {
      redirect: {
        destination: '/welcome/brand/retailers',
        permanent: false
      }
    };
  }

  if (!accountBrand.annual_turnover_btb_avg || !accountBrand.annual_turnover_btc_avg) {
    return {
      redirect: {
        destination: '/welcome/brand/annual-turnover',
        permanent: false
      }
    };
  }

  return {
    props: { session }
  };
});

// Step 4
const Page: FC = () => <AboutPage />;

export default Page;
