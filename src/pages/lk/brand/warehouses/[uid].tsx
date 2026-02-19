import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { checkCurrentAccountStatus } from '@/fsd/entities/brands/utils/state';
import { geoApi } from '@/fsd/entities/geo/store';
import { warehousesApi } from '@/fsd/entities/warehouses/store';
import { WarehousePage } from '@/fsd/pages/lk/brand/warehouses/WarehousePage';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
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
  const destination = checkCurrentAccountStatus(result.data);

  if (destination) {
    return {
      redirect: {
        destination,
        permanent: false
      }
    };
  }

  const uid = getQueryStringParam(ctx.params, 'uid');

  if (!uid) {
    return { notFound: true };
  }

  store.dispatch(warehousesApi.endpoints.getWarehouse.initiate(uid));
  store.dispatch(geoApi.endpoints.getCountries.initiate());

  await Promise.all([
    ...store.dispatch(warehousesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(geoApi.util.getRunningQueriesThunk())
  ]);

  const warehouseData = warehousesApi.endpoints.getWarehouse.select(uid)(store.getState());

  if (!warehouseData.data) {
    return { notFound: true };
  }

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Бренда - Панель приборов</title>
    </Head>

    <WarehousePage />
  </>
);

export default Page;
