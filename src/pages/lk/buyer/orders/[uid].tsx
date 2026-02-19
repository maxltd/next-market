import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { orderBuyerApi } from '@/fsd/entities/orders/store/order-buyer.api';
import { OrderPage } from '@/fsd/pages/lk/buyer/OrderPage';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import { getQueryStringParam } from '@/uix/utils/router';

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

  const uid = getQueryStringParam(ctx.params, 'uid');

  if (!uid) {
    return {
      notFound: true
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

  store.dispatch(orderBuyerApi.endpoints.getOrderInfo.initiate(uid));

  await Promise.all(store.dispatch(orderBuyerApi.util.getRunningQueriesThunk()));

  const resultOrder = orderBuyerApi.endpoints.getOrderInfo.select(uid)(store.getState());

  if (!resultOrder.data || !resultOrder.data.data) {
    return {
      notFound: true
    };
  }

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Покупателя - Заказ</title>
    </Head>

    <OrderPage />
  </>
);

export default Page;
