import Head from 'next/head';
import Link from 'next/link';
import { FC, useMemo } from 'react';

import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons';

import { AddIcon } from './icons/AddIcon';

import s from './DashboardPage.module.scss';

export const DashboardPage: FC = () => {
  const { user, accountBuyer, profile } = useCurrentAccount();
  const { data: countriesData } = useGetCountriesQuery();

  const address = useMemo(() => {
    if (!profile) {
      return '';
    }

    if (profile.company_legal_address) {
      return profile.company_legal_address;
    }

    const country = countriesData?.items.find((c) => profile.country_id === c.id);

    return [
      country?.name,
      profile.postcode,
      profile.city ? `г. ${profile.city}` : '',
      profile.street,
      profile.house_number ? `д. ${profile.house_number}` : ''
    ]
      .filter(Boolean)
      .join(', ');
  }, [countriesData, profile]);

  return (
    <CommonBuyerLayout>
      <Head>
        <title>Панель приборов</title>
      </Head>

      <Title type="h3Secondary">Панель приборов</Title>

      <div className={s.columns}>
        <div className={s.item}>
          <div className={s.content}>
            <Title type="h5" className={s.order}>
              Заказы
            </Title>

            <Text className={s.orderText}>Вы еще не разместили ни одного заказа</Text>
          </div>

          <div className={s.content}>
            <Title type="h5" className={s.order}>
              Счета
            </Title>

            <Text className={s.orderText}>Вы еще не получили ни одного счета</Text>
          </div>
        </div>

        <div className={s.item}>
          <div className={s.content}>
            <Title type="h5" className={s.order}>
              Данные вашего аккаунта
            </Title>

            <div className={s.wrapper}>
              <Title className={s.title} type="h6">
                <b>Данные учетной записи</b>
              </Title>

              {accountBuyer && (
                <Text className={s.text}>{`${accountBuyer.name} ${accountBuyer.surname}`} </Text>
              )}

              {user && <Text className={s.text}>{user.email}</Text>}

              <Text className={s.modify}>
                <Link href="/lk/buyer/profile">Редактировать информацию об учетной записи</Link>
              </Text>

              <Title className={s.title} type="h6">
                <b>Реквизиты компании</b>
              </Title>

              <div>
                {accountBuyer?.company_title && (
                  <Text className={s.text}>{accountBuyer.company_title}</Text>
                )}

                {accountBuyer?.company_inn && (
                  <Text className={s.text}>ИНН: {accountBuyer.company_inn}</Text>
                )}

                {address && <Text className={s.text}>{address}</Text>}
              </div>

              <Text className={s.modify}>
                <Link href="/lk/buyer/profile">Редактировать информацию о компании</Link>
              </Text>
            </div>
          </div>
        </div>
      </div>

      <div className={s.cards}>
        <div className={s.card}>
          <div className={s.icon}>
            <AddIcon className={s.svg} />
          </div>

          <Title type="h4" className={s.title}>
            Пригласите других ритейлеров на THE MONO и получите 3000 рублей на покупки
          </Title>

          <Text className={s.text}>
            Приглашайте других продавцов и получайте 3000 рублей на покупки за каждого успешного
            реферала.
          </Text>

          <Button preset="primarySolidLink" href="/lk/buyer/referrals">
            Пригласить ритейлеров
          </Button>
        </div>

        <div className={s.card}>
          <div className={s.icon}>
            <AddIcon className={s.svgTwo} />
          </div>

          <Title type="h4" className={s.title}>
            Получайте 3000 рублей на покупки каждый раз, когда вы приглашаете новый бренд
          </Title>

          <Text className={s.text}>
            Пригласите бренд и получите промокод на скидку в размере 3000 рублей, если вы первыми
            порекомендуете бренд и он зарегистрируется.
          </Text>

          <Button preset="primarySolidLink" href="/lk/buyer/referrals">
            Пригласить бренды
          </Button>
        </div>
      </div>
    </CommonBuyerLayout>
  );
};
