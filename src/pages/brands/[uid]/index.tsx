import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { FC } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { productsPublicApi } from '@/fsd/entities/products/store/products-public';
import {
  showcasesPublicApi,
  useGetShowcaseQuery
} from '@/fsd/entities/showcases/store/showcases-public-api';
import { BrandAuthorizedUser } from '@/fsd/pages/BrandPages';
import { BrandPage } from '@/fsd/pages/brands/BrandPage';
import { BASE_URL } from '@/fsd/shared/configs/domains';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { wrapper } from '@/fsd/shared/redux/store';
import { authOptions } from '@/pages/api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const uid = getQueryStringParam(ctx.params, 'uid');

  if (!uid) {
    return { notFound: true };
  }

  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  if (session) {
    store.dispatch(setAccessToken(session.access || null));
    store.dispatch(accountApi.endpoints.getCurrentAccount.initiate());
  }

  store.dispatch(categoriesApi.endpoints.getPublicCategories.initiate());
  store.dispatch(showcasesPublicApi.endpoints.getShowcase.initiate(uid));
  store.dispatch(productsPublicApi.endpoints.getProductsOfShowcase.initiate(uid));

  await Promise.all([
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesPublicApi.util.getRunningQueriesThunk()),
    ...store.dispatch(productsPublicApi.util.getRunningQueriesThunk()),
    ...(session ? store.dispatch(accountApi.util.getRunningQueriesThunk()) : [])
  ]);

  const showcaseData = showcasesPublicApi.endpoints.getShowcase.select(uid)(store.getState());

  if (!showcaseData) {
    return { notFound: true };
  }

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
  const router = useRouter();
  const uid = getQueryStringParam(router.query, 'uid');
  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid });
  const { isAuthorized } = useCurrentAccount();

  const showcase = showcaseData?.data.showcase ?? null;
  const categories = showcaseData?.data.categories ?? [];
  const category = categories[0] ?? null;
  const brandTitle = showcase?.shop_name;
  const categoryTitle = category?.title;
  const logo = showcase?.logo_file?.path;

  return (
    <>
      <Head>
        <title>{`${brandTitle} на THE MONO - Оптовые закупки ${categoryTitle}`}</title>

        <meta
          name="description"
          content={`Откройте для себя эксклюзивные коллекции ${brandTitle} на THE MONO. Заказывайте ${categoryTitle} напрямую у производителя с выгодными условиями.`}
        />

        <meta
          name="keywords"
          content={`${brandTitle}, оптовые закупки, ${categoryTitle} оптом, модные бренды, розничная торговля, THE MONO`}
        />

        {!!logo && <meta property="og:image" content={`${BASE_URL}${logo}`} />}
      </Head>

      {isAuthorized ? <BrandAuthorizedUser /> : <BrandPage />}
    </>
  );
};

export default Page;
