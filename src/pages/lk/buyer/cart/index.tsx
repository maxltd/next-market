import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { cartApi } from '@/fsd/entities/orders/store/cart.api';
import { CartPage } from '@/fsd/pages/lk/seller/Cart/ui/CartPage';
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

  store.dispatch(cartApi.endpoints.getCart.initiate());

  await Promise.all(store.dispatch(cartApi.util.getRunningQueriesThunk()));

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Покупателя - Бренды</title>
    </Head>

    <CartPage />
  </>
);

export default Page;
