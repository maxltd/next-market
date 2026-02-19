import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { checkCurrentAccountStatus } from '@/fsd/entities/brands/utils/state';
import { showcasesOwnedApi } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { ShowcaseFormPage } from '@/fsd/pages/lk/brand/showcases/ShowcaseFormPage';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);
  const uid = getQueryStringParam(ctx.params, 'uid');

  if (!session || !uid) {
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

  store.dispatch(showcasesOwnedApi.endpoints.getShowcase.initiate(uid));

  await Promise.all(store.dispatch(showcasesOwnedApi.util.getRunningQueriesThunk()));

  const showcase = showcasesOwnedApi.endpoints.getShowcase.select(uid)(store.getState());

  if (!showcase) {
    return { notFound: true };
  }

  return {
    props: { session }
  };
});

const Page: FC = () => (
  <>
    <Head>
      <title>ЛК Бренда - Редактирование витрины</title>
    </Head>

    <ShowcaseFormPage />
  </>
);

export default Page;
