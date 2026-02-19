import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { checkCurrentAccountStatus } from '@/fsd/entities/brands/utils/state';
import { financesApi } from '@/fsd/entities/finances/store';
import { AddBankAccountPage } from '@/fsd/pages/lk/brand/accounts/AddBankAccountPage';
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

  store.dispatch(financesApi.endpoints.getBankAccount.initiate(uid));

  await Promise.all(store.dispatch(financesApi.util.getRunningQueriesThunk()));

  const bankAccountData = financesApi.endpoints.getBankAccount.select(uid)(store.getState());

  if (!bankAccountData.data) {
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

    <AddBankAccountPage />
  </>
);

export default Page;
