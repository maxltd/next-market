import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { FC, useMemo } from 'react';

import { accountApi } from '@/fsd/entities/accounts/store';
import { setAccessToken } from '@/fsd/entities/auth/store/auth.slice';
import {
  categoriesApi,
  useGetCategoriesMetaQuery
} from '@/fsd/entities/categories/store/categories.api';
import { showcasesPublicApi } from '@/fsd/entities/showcases/store/showcases-public-api';
import { CategoryPage } from '@/fsd/pages/categories/CategoryPage';
import { checkCurrentAccountStatus } from '@/fsd/shared/helpers/backend';
import { wrapper } from '@/fsd/shared/redux/store';

import { authOptions } from '../api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  const pathChunks = [
    'fashion',
    ...(ctx.params && ctx.params.path instanceof Array ? ctx.params.path : [])
  ]
    .filter((c) => typeof c === 'string')
    .map((c) => c.trim())
    .filter(Boolean);

  store.dispatch(categoriesApi.endpoints.getPublicCategories.initiate());
  store.dispatch(categoriesApi.endpoints.getCategoriesMeta.initiate(pathChunks));
  store.dispatch(showcasesPublicApi.endpoints.getShowcasesForCategories.initiate(pathChunks));

  await Promise.all([
    ...store.dispatch(categoriesApi.util.getRunningQueriesThunk()),
    ...store.dispatch(showcasesPublicApi.util.getRunningQueriesThunk())
  ]);

  const categories = categoriesApi.endpoints.getCategoriesMeta.select(pathChunks)(store.getState());

  if (!categories.data?.data.allFound) {
    return { notFound: true };
  }

  if (session) {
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
  }

  return {
    props: { session }
  };
});

const Page: FC = () => {
  const router = useRouter();

  const pathChunks = useMemo(
    () =>
      ['fashion', ...(router.query.path instanceof Array ? router.query.path : [])]
        .filter((c) => typeof c === 'string')
        .map((c) => c.trim())
        .filter(Boolean),
    [router]
  );

  const { data: categoriesMetaData } = useGetCategoriesMetaQuery(pathChunks);

  const categories = categoriesMetaData?.data.categories || [];
  const isRootCategory = categories.length <= 1;
  const lastCategory = categories.length ? categories[categories.length - 1] : null;

  return (
    <>
      <Head>
        <title>
          {isRootCategory
            ? 'Каталог уникальных брендов на THE MONO - Одежда, Обувь, Аксессуары, Предметы интерьера'
            : `${
                lastCategory && lastCategory.title
                  ? lastCategory.title[0].toUpperCase() + lastCategory.title.substring(1)
                  : ''
              } от лучших брендов России, Грузии и СНГ - Каталог на THE MONO`}
        </title>

        <meta
          name="description"
          content={
            isRootCategory
              ? 'Исследуйте широкий ассортимент локальных брендов одежды, обуви и аксессуаров. Найдите идеального поставщика для вашего бизнеса на THE MONO.'
              : 'Выбирайте товары для своего бизнеса из эксклюзивного ассортимента ведущих локальных брендов. Оптовые закупки с низкой минимальной суммой заказа на THE MONO.'
          }
        />

        <meta
          name="keywords"
          content={
            isRootCategory
              ? 'каталог брендов, одежда оптом, обувь оптом, аксессуары оптом, оптовые закупки, розничная торговля, увеличение продаж'
              : `${
                  lastCategory ? lastCategory.title : ''
                }, оптовые закупки, модные бренды, розничная торговля, эксклюзивные коллекции, товары для бизнеса`
          }
        />
      </Head>

      <CategoryPage />
    </>
  );
};

export default Page;
