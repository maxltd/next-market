import { getServerSession } from 'next-auth';
import Head from 'next/head';
import { FC } from 'react';

import IncreasingSales from '@/fsd/pages/increasingSales/IncreasingSales';
import { wrapper } from '@/fsd/shared/redux/store';

import { authOptions } from './api/auth/[...nextauth]';

export const getServerSideProps = wrapper.getServerSideProps(() => async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);

  if (session) {
    return {
      redirect: {
        destination: '/',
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
      <title>
        Увеличьте оптовые продажи с THE MONO - Получите доступ к тысячам ритейлеров в одном месте
      </title>

      <meta
        name="description"
        content="Выходите на новые рынки и увеличьте продажи с THE MONO. Присоединяйтесь к онлайн платформе оптовой торговли. Ваши будущие партнеры уже ждут."
      />

      <meta
        name="keywords"
        content="платформа для оптовых продаж, оптовый маркетплейс, байеры, мультибрендовые бутики, оптовые поставки, продать оптом"
      />
    </Head>

    <IncreasingSales />
  </>
);

export default Page;
