import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { getRedirectUrlForIncompletedRegister } from '@/fsd/entities/brands/utils/state';
import { warehousesApi } from '@/fsd/entities/warehouses/store';
import { DeliveryFormPage } from '@/fsd/pages/lk/brand/delivery/DeliveryFormPage';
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

  await Promise.all(store.dispatch(accountApi.util.getRunningQueriesThunk()));

  const result = accountApi.endpoints.getCurrentAccount.select()(store.getState());

  if (!result.data) {
    throw new Error('Fail loading profile');
  }

  const { user, accountBrand } = result.data.data;

  if (user.type !== EUserType.brand) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  if (!accountBrand) {
    throw new Error('Fail loading profile');
  }

  const redirectUrl = getRedirectUrlForIncompletedRegister(accountBrand);

  if (redirectUrl) {
    return {
      redirect: {
        destination: redirectUrl,
        permanent: false
      }
    };
  }

  store.dispatch(warehousesApi.endpoints.getWarehouses.initiate());

  await Promise.all(store.dispatch(warehousesApi.util.getRunningQueriesThunk()));

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Бренда - Панель приборов</title>
    </Head>

    <DeliveryFormPage />
  </>
);

export default Page;
