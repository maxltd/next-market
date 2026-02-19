import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { orderBuyerApi } from '@/fsd/entities/orders/store/order-buyer.api';
import { CartCheckout } from '@/fsd/pages/lk/seller/CartCheckout';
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

  const id = getQueryStringParam(ctx.query, 'id');

  if (!id) {
    return {
      notFound: true
    };
  }

  store.dispatch(setAccessToken(session.access || null));
  store.dispatch(orderBuyerApi.endpoints.checkOrderExists.initiate(id));

  await Promise.all(store.dispatch(orderBuyerApi.util.getRunningQueriesThunk()));

  const orderExistsRes = orderBuyerApi.endpoints.checkOrderExists.select(id)(store.getState());

  if (!orderExistsRes.data || !orderExistsRes.data.success) {
    return {
      notFound: true
    };
  }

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

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Покупателя - Оформление заказа</title>
    </Head>

    <CartCheckout step="done" />
  </>
);

export default Page;
