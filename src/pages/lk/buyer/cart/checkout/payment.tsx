import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { orderCreateApi } from '@/fsd/entities/orders/store/order-create.api';
import { CartCheckout } from '@/fsd/pages/lk/seller/CartCheckout';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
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

  store.dispatch(orderCreateApi.endpoints.getOrder.initiate());

  await Promise.all(store.dispatch(orderCreateApi.util.getRunningQueriesThunk()));

  const orderResult = orderCreateApi.endpoints.getOrder.select()(store.getState());

  if (!orderResult.data || !orderResult.data.data.showcases.length) {
    return {
      redirect: {
        destination: '/lk/buyer/cart',
        permanent: false
      }
    };
  }

  if (!orderResult.data.data.delivery.company_name) {
    return {
      redirect: {
        destination: '/lk/buyer/cart/checkout',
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

    <CartCheckout step="payment" />
  </>
);

export default Page;
