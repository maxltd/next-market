import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';

import { BrandTable } from '../../components/BrandTable/BrandTable';
import { DynamicSwitcher } from '../../components/DynamicSwitcher/DynamicSwitcher';

import s from './ReferralsBrandsPage.module.scss';

export const ReferralsBrandsPage: FC = () => (
  <CommonBuyerLayout>
    <Title className={s.header} type="h3">
      Приглашения
    </Title>

    <DynamicSwitcher title="Пригласить бренды" second_title="Прошлые приглашения">
      <BrandTable />

      <Text>
        Теперь вы можете рекомендовать свои бренды и заработать немного денег, пользуясь нашими
        условиями покупки, такими как низкие минимальные суммы, беплатная доставка и гибкие условия
        оплаты. Узнайте больше о рекомендациях брендов.
      </Text>
    </DynamicSwitcher>
  </CommonBuyerLayout>
);
