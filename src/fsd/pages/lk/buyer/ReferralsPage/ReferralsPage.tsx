import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons';

import s from './ReferralsPage.module.scss';

export const ReferralsPage: FC = () => (
  <CommonBuyerLayout>
    <Title type="h3">Приглашения</Title>

    <div className={s.columns}>
      <div className={s.column}>
        <Title className={s.title} type="h5">
          Пригласите ваших коллег-ритейлеров
        </Title>

        <Text className={s.text}>
          Каждый ритейлер, которого вы пригласите, получит 3000 рублей на баланс. А еще приятнее,
          что вы тоже получите 3000 рублей за каждого ритейлера.
        </Text>

        <Title className={s.subtitle} type="h6">
          Приглашенные ритейлеры также получают следующие преимущества:
        </Title>

        <div className={s.item}>
          <Text className={s.number}>1</Text>

          <Text>Приветственный бонус на 3000 руб</Text>
        </div>

        <div className={s.item}>
          <Text className={s.number}>2</Text>

          <Text>Бесплатная доставка свыше 50 000 руб</Text>
        </div>

        <div className={s.item}>
          <Text className={s.number}>3</Text>

          <Text>Возможность отсросчти платежа до 60 дней позже</Text>
        </div>

        <Button
          preset="thirdlyLink"
          href="/lk/buyer/referrals/buyers"
          className="uix-x-button-margin-x"
        >
          Пригласить ритейлеров
        </Button>
      </div>

      <div className={s.column}>
        <Title className={s.title} type="h5">
          Пригласите бренды
        </Title>

        <Text className={s.text}>
          За каждый бренд, который вы приглашаете, вы получаете скидку на 3000 руб.
        </Text>

        <Title className={s.subtitle} type="h6">
          Как это работает:
        </Title>

        <div className={s.item}>
          <Text className={s.number}>1</Text>

          <Text>Пригласите свои любимые бренды</Text>
        </div>

        <div className={s.item}>
          <Text className={s.number}>2</Text>

          <Text>Мы помогаем им начать продавать на THE MONO</Text>
        </div>

        <div className={s.item}>
          <Text className={s.number}>3</Text>

          <Text>После их первого заказа вы получаете промокод на 3000 руб .</Text>
        </div>

        <Button
          preset="thirdlyLink"
          href="/lk/buyer/referrals/brands"
          className="uix-x-button-margin-x special"
        >
          Пригласить бренды
        </Button>
      </div>
    </div>
  </CommonBuyerLayout>
);
