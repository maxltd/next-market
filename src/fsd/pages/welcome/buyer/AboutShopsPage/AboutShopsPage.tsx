import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import {
  OFFLINE_SHOPS_COUNT_OPTIONS,
  ONLINE_SHOPS_COUNT_OPTIONS
} from '@/fsd/entities/buyers/constants/shops';
import { IBuyerShopsCount } from '@/fsd/entities/buyers/model/types';
import { useStoreRegisterShopsCountMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/types/types';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { RectangleOptionsList } from '@/fsd/widgets/welcome/RectangleOptionsList';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './AboutShopsPage.module.scss';

export const AboutShopsPage: FC = () => {
  const { accountBuyer } = useCurrentAccount();
  const [storeRegisterShopsCount] = useStoreRegisterShopsCountMutation();
  const router = useRouter();

  const [offlineShopsCount, setOfflineShopsCount] = useState<IOption['value'][]>(() =>
    accountBuyer?.offline_shops_count ? [accountBuyer.offline_shops_count] : []
  );
  const [onlineShopsCount, setOnlineShopsCount] = useState<IOption['value'][]>(() =>
    accountBuyer?.online_shops_count ? [accountBuyer.online_shops_count] : []
  );

  const handleStore = async () => {
    if (offlineShopsCount.length && onlineShopsCount.length) {
      try {
        const response = await storeRegisterShopsCount({
          offline_shops_count: offlineShopsCount[0] as IBuyerShopsCount,
          online_shops_count: onlineShopsCount[0] as IBuyerShopsCount
        }).unwrap();

        if (response.success) {
          router.push('/welcome/buyer/purchases');
        } else {
          toast.error('Не удалось сохранить категории');
        }
      } catch (e) {
        console.error(e);
        toast.error('Не удалось сохранить категории');
      }
    }
  };

  useEffect(() => {
    if (accountBuyer) {
      setOfflineShopsCount(
        accountBuyer.offline_shops_count ? [accountBuyer.offline_shops_count] : []
      );
      setOnlineShopsCount(accountBuyer.online_shops_count ? [accountBuyer.online_shops_count] : []);
    }
  }, [accountBuyer]);

  return (
    <WelcomeLayout step="2" steps="7" heading="Расскажите немного о своем бизнесе">
      <div className={s.content_wrapper}>
        <Text style="p1" className={s.subheader}>
          У вас есть офлайн магазины?
        </Text>

        <RectangleOptionsList
          className={s.card_wrapper}
          value={offlineShopsCount}
          onChange={setOfflineShopsCount}
          items={OFFLINE_SHOPS_COUNT_OPTIONS}
        />

        <Text style="p1" className={s.subheader}>
          У вас есть интернет-магазин?
        </Text>

        <RectangleOptionsList
          className={s.card_wrapper}
          value={onlineShopsCount}
          onChange={setOnlineShopsCount}
          items={ONLINE_SHOPS_COUNT_OPTIONS}
        />

        <div className={s.btns}>
          <Button preset="secondary" element={Link} href="/welcome/buyer/business-categories">
            НАЗАД
          </Button>

          <Button
            disabled={!offlineShopsCount.length || !onlineShopsCount.length}
            preset="thirdly"
            onClick={handleStore}
          >
            ДАЛЕЕ
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
