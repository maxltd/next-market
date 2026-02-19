import { FC, MouseEvent } from 'react';

import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons';

import { DynamicSwitcher } from '../../components/DynamicSwitcher/DynamicSwitcher';

import s from './ReferralsBuyersPage.module.scss';
import { useGetReferralLinkQuery } from '@/fsd/entities/referrals/store';

export const ReferralsBuyersPage: FC = () => {
  const { data: linkData } = useGetReferralLinkQuery();

  const copy = async (e: MouseEvent) => {
    e.preventDefault();
    if (linkData) {
      await navigator.clipboard.writeText(linkData.data.url);
    }
  }

  return <CommonBuyerLayout>
    <Title className={s.title}>Приглашения</Title>

    <DynamicSwitcher title="Пригласить ритейлеров" second_title="Прошлые приглашения">
      <div>
        <Title type="h5" className={s.subtitle}>
          Реферальная ссылка
        </Title>

        <Text className={s.text}>
          Каждый ритейлер, которого вы приглашаете, получает промокод на 3000 руб, и вы тоже.
        </Text>

        <div className={s.link}>
          <Input
            formFieldClassName={s.formField}
            placeholder="https://www.behance.net/?tracking_source=nav20"
            value={linkData ? linkData.data.url : ''}
            disabled
          />

          <Button className="uix-x-button-thirdly uix-x-button-new-color" onClick={copy}>копировать</Button>
        </div>
      </div>

      <Text style="p2">
        После того, как вы отправили приглашение ритейлеру воспользовавшись вашей личной ссылкой,
        эти приглашения будут отображаться здесь.
      </Text>
    </DynamicSwitcher>
  </CommonBuyerLayout>
};
