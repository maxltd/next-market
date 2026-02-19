import { getServerSession } from 'next-auth';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { EmployeePage } from '@/fsd/pages/lk/brand/Employee/EmployeePage';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import Head from 'next/head';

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

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Бренда - Пользователи</title>
    </Head>

    <EmployeePage />
  </>
);

export default Page;
