import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { checkCurrentAccountStatus } from '@/fsd/entities/brands/utils/state';
import { showcasesOwnedApi } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { ShowcasesPage } from '@/fsd/pages/lk/brand/showcases/ShowcasesPage';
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
  store.dispatch(showcasesOwnedApi.endpoints.getShowcases.initiate());

  await Promise.all([
    ...store.dispatch(accountApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesOwnedApi.util.getRunningQueriesThunk())
  ]);

  const accountsData = accountApi.endpoints.getCurrentAccount.select()(store.getState());
  const destination = checkCurrentAccountStatus(accountsData.data);

  if (destination) {
    return {
      redirect: {
        destination,
        permanent: false
      }
    };
  }

  const showcases = showcasesOwnedApi.endpoints.getShowcases.select()(store.getState());
  const showcasesList = showcases.data?.data ?? [];
  const showcasesCount = showcasesList.length ?? 0;

  if (!showcasesCount) {
    throw new Error('Default showcase is not found');
  }

  if (showcasesCount === 1) {
    return {
      redirect: {
        destination: `/lk/brand/showcases/${showcasesList[0].id}`,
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
      <title>ЛК Бренда - Витрины</title>
    </Head>

    <ShowcasesPage />
  </>
);

export default Page;
