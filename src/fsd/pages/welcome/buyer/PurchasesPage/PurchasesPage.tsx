import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import {
  TOTAL_MONTH_PURCHASE_SUM_OPTIONS,
  TOTAL_ONLINE_PURCHASES_OPTIONS
} from '@/fsd/entities/buyers/constants/purchases';
import {
  IBuyerTotalMonthPurchaseSum,
  IBuyerTotalOnlinePurchases
} from '@/fsd/entities/buyers/model/types';
import { useStoreRegisterPurchasesMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/types/types';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { RectangleOptionsList } from '@/fsd/widgets/welcome/RectangleOptionsList';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './PurchasesPage.module.scss';

export const PurchasesPage = () => {
  const { accountBuyer } = useCurrentAccount();
  const [storeRegisterPurchases] = useStoreRegisterPurchasesMutation();
  const router = useRouter();

  const [totalMonthPurchaseSum, setTotalMonthPurchaseSum] = useState<IOption['value'][]>(() =>
    accountBuyer?.total_month_purchase_sum ? [accountBuyer.total_month_purchase_sum] : []
  );
  const [totalOnlinePurchases, setTotalOnlinePurchases] = useState<IOption['value'][]>(() =>
    accountBuyer?.total_online_purchases ? [accountBuyer.total_online_purchases] : []
  );

  const handleStore = async () => {
    if (totalMonthPurchaseSum.length && totalOnlinePurchases.length) {
      try {
        const response = await storeRegisterPurchases({
          total_month_purchase_sum: totalMonthPurchaseSum[0] as IBuyerTotalMonthPurchaseSum,
          total_online_purchases: totalOnlinePurchases[0] as IBuyerTotalOnlinePurchases
        }).unwrap();

        if (response.success) {
          router.push('/welcome/buyer/about');
        } else {
          toast.error('Не удалось сохранить данные');
        }
      } catch (e) {
        console.error(e);
        toast.error('Не удалось сохранить данные');
      }
    }
  };

  useEffect(() => {
    if (accountBuyer) {
      setTotalMonthPurchaseSum(
        accountBuyer.total_month_purchase_sum ? [accountBuyer.total_month_purchase_sum] : []
      );
      setTotalOnlinePurchases(
        accountBuyer.total_online_purchases ? [accountBuyer.total_online_purchases] : []
      );
    }
  }, [accountBuyer]);

  return (
    <WelcomeLayout step="3" steps="7" heading="Расскажите немного о своем бизнесе">
      <div className={s.wrapper}>
        <Text style="p1" className={s.subheader}>
          На какую сумму в среднем вы закупаете? (ежегодно)
        </Text>

        <RectangleOptionsList
          className={s.card_wrapper}
          value={totalMonthPurchaseSum}
          onChange={setTotalMonthPurchaseSum}
          items={TOTAL_MONTH_PURCHASE_SUM_OPTIONS}
        />

        <Text style="p1" className={s.subheader}>
          Какой процент закупаете в интернете?
        </Text>

        <RectangleOptionsList
          className={s.card_wrapper}
          value={totalOnlinePurchases}
          onChange={setTotalOnlinePurchases}
          items={TOTAL_ONLINE_PURCHASES_OPTIONS}
        />

        <div className={s.btns}>
          <Button className="uix-x-button-secondary" element={Link} href="/welcome/buyer/shops">
            НАЗАД
          </Button>

          <Button
            className="uix-x-button-thirdly"
            disabled={!totalMonthPurchaseSum.length || !totalOnlinePurchases.length}
            onClick={handleStore}
          >
            ДАЛЕЕ
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
