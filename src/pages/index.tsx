import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { showcasesPublicApi } from '@/fsd/entities/showcases/store/showcases-public-api';
import { HomeBrandsPage } from '@/fsd/pages/home/HomeBrandsPage';
import { HomeBuyersPage } from '@/fsd/pages/home/HomeBuyersPage';
import { HomeGuestsDarkPage } from '@/fsd/pages/home/HomeGuestsDarkPage';
import { blogApi } from '@/fsd/request/blog/blogApi/blogApi';
import { accordionApi } from '@/fsd/request/faq/accordionApi/accordionApi';
import { reviewsApi } from '@/fsd/request/reviews/reviewsApi';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { wrapper } from '@/fsd/shared/redux/store';

import { authOptions } from './api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  if (session) {
    store.dispatch(setAccessToken(session.access || null));
    store.dispatch(accountApi.endpoints.getCurrentAccount.initiate());
  }

  store.dispatch(accordionApi.endpoints.getAccrodion.initiate());
  store.dispatch(blogApi.endpoints.getBlog.initiate());
  store.dispatch(reviewsApi.endpoints.getReviews.initiate());
  store.dispatch(showcasesPublicApi.endpoints.getPopularShowcases.initiate());

  await Promise.all([
    ...store.dispatch(accordionApi.util.getRunningQueriesThunk()),
    ...store.dispatch(blogApi.util.getRunningQueriesThunk()),
    ...store.dispatch(reviewsApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesPublicApi.util.getRunningQueriesThunk()),
    ...(session ? store.dispatch(accountApi.util.getRunningQueriesThunk()) : [])
  ]);

  if (session) {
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
  }

  return {
    props: { session }
  };
});

const Page: FC = () => {
  const { isAuthorized, isCurrentAccountLoading, user } = useCurrentAccount();

  if (isAuthorized && isCurrentAccountLoading) {
    return null;
  }

  return (
    <>
      <Head>
        <title>
          THE MONO - Ваша платформа для оптовых закупок уникальных товаров локальных брендов
        </title>

        <meta
          name="description"
          content="Объединяем лучшие локальные бренды одежды, обуви, аксессуаров и розничных продавцов. Откройте для себя удобство и выгоду оптовых закупок с THE MONO."
        />

        <meta
          name="keywords"
          content="оптовые закупки, модные бренды, розничная торговля, байеры, локальные бренды, Россия, Грузия, СНГ"
        />
      </Head>

      {!user && <HomeGuestsDarkPage />}

      {!!user && user.type === EUserType.brand && <HomeBrandsPage />}

      {!!user && user.type === EUserType.buyer && <HomeBuyersPage />}
    </>
  );
};

export default Page;
