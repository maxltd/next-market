import { FC, useCallback } from 'react';

import { IEmailSettingsRequest } from '@/fsd/entities/buyers/model/buyer-profile.http';
import { useStoreProfileEmailSettingsMutation } from '@/fsd/entities/buyers/store/buyer-profile-owned.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Switch } from '@/fsd/shared/ui/Switch';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';

import s from './EmailSettingsPage.module.scss';

export const EmailSettingsPage: FC = () => {
  const { accountBuyer, refetchCurrentAccount } = useCurrentAccount();
  const [storeProfileEmailSettings] = useStoreProfileEmailSettingsMutation();

  const handleSettingsChange = useCallback(
    async (key: keyof IEmailSettingsRequest, checked?: boolean) => {
      try {
        await storeProfileEmailSettings({ [key]: checked }).unwrap();
        refetchCurrentAccount();
      } catch (e) {}
    },
    [storeProfileEmailSettings, refetchCurrentAccount]
  );

  return (
    <CommonBuyerLayout>
      <Title className={s.header}>Ваши настройки почты</Title>

      <div className={s.columns}>
        <div className={s.item}>
          <div className={s.subitem}>
            <Title type="h5">Подборки новых брендов</Title>

            <Text className={s.text} style="p4">
              Раз в неделю мы будем присылать вам электронное письмо с информацией о новых брендах,
              появившихся в вашей любимой категории
            </Text>
          </div>

          <div>
            <Switch
              onChange={(e) => handleSettingsChange('is_email_notify_new_brands', e.target.checked)}
              checked={accountBuyer?.is_email_notify_new_brands || false}
            />
          </div>
        </div>

        <div className={s.item}>
          <div className={s.subitem}>
            <Title type="h5">Обновления от брендов, на которые вы подписаны</Title>

            <Text className={s.text} style="p4">
              Если вы отмените подписку на бренд, вы больше не будете получать обновления. Вы можете
              управлять этим из личного кабинета в разделе “Бренды”. Вы можете отказаться от
              подписки на все обновления, переключив ползунок влево
            </Text>
          </div>

          <div>
            <Switch
              onChange={(e) =>
                handleSettingsChange('is_email_notify_followed_brands', e.target.checked)
              }
              checked={accountBuyer?.is_email_notify_followed_brands || false}
            />
          </div>
        </div>

        <div className={s.item}>
          <div className={s.subitem}>
            <Title type="h5">Входящие уведомления</Title>

            <Text className={s.text} style="p4">
              Получать уведомления о новых сообщениях в чатах прямо на свой почтовый ящик
            </Text>
          </div>

          <div>
            <Switch
              onChange={(e) =>
                handleSettingsChange('is_email_notify_notifications', e.target.checked)
              }
              checked={accountBuyer?.is_email_notify_notifications || false}
            />
          </div>
        </div>

        <div className={s.item}>
          <div className={s.subitem}>
            <Title type="h5">Персональные рекомендации</Title>

            <Text className={s.text} style="p4">
              Подборка новых товаров и брендов, основанная на вашей поисковой активности и типе
              вашего магазина. Приходит на почту каждый четверг во второй половине дня
            </Text>
          </div>

          <div>
            <Switch
              onChange={(e) =>
                handleSettingsChange('is_email_notify_recommendations', e.target.checked)
              }
              checked={accountBuyer?.is_email_notify_recommendations || false}
            />
          </div>
        </div>

        <div className={s.item}>
          <div className={s.subitem}>
            <Title type="h5">Акции и события</Title>

            <Text className={s.text} style="p4">
              Ежемесячная рассылка с эксклюзивными скидками, акциями и событиями THE MONO
            </Text>
          </div>

          <div>
            <Switch
              onChange={(e) => handleSettingsChange('is_email_notify_promotions', e.target.checked)}
              checked={accountBuyer?.is_email_notify_promotions || false}
            />
          </div>
        </div>

        <div className={s.item}>
          <div className={s.subitem}>
            <Title type="h5">Коммуникации c брендами</Title>

            <Text className={s.text} style="p4">
              Вы можете получать сообщения от брендов, страницы которых недавно просматривали. А
              также оповещения о новых коллекциях и специальных предложениях от этих брендов
            </Text>
          </div>

          <div>
            <Switch
              onChange={(e) =>
                handleSettingsChange('is_email_notify_brands_communications', e.target.checked)
              }
              checked={accountBuyer?.is_email_notify_brands_communications || false}
            />
          </div>
        </div>
      </div>
    </CommonBuyerLayout>
  );
};
