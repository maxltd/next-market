import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';

import { EAnnualTurnoverAvg } from '@/fsd/entities/brands/model/types';
import { useStoreRegisterAnnualTurnoverMutation } from '@/fsd/entities/brands/store/brand-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/types/types';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { RectangleOptionsList } from '@/fsd/widgets/welcome/RectangleOptionsList';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './AnnualTurnoverPage.module.scss';

const annualTurnoverBtbAvgOptions: IOption[] = [
  { label: 'Только начинаю', value: EAnnualTurnoverAvg.starter },
  { label: '<500 тыс.руб', value: EAnnualTurnoverAvg.less500k },
  { label: '500 тыс - 1 млн.руб', value: EAnnualTurnoverAvg.from500kTo1m },
  { label: '1-5 млн.руб', value: EAnnualTurnoverAvg.from1mTo5m },
  { label: '5-10 млн.руб', value: EAnnualTurnoverAvg.from5mTo10m },
  { label: '10-50 млн.руб', value: EAnnualTurnoverAvg.from10mTo50m },
  { label: '>50 млн.руб', value: EAnnualTurnoverAvg.moreThan50m }
];

const annualTurnoverBtcAvgOptions: IOption[] = [
  { label: 'Не продаю В2С', value: EAnnualTurnoverAvg.starter },
  { label: '<500 тыс.руб', value: EAnnualTurnoverAvg.less500k },
  { label: '500 тыс - 1 млн.руб', value: EAnnualTurnoverAvg.from500kTo1m },
  { label: '1-5 млн.руб', value: EAnnualTurnoverAvg.from1mTo5m },
  { label: '5-10 млн.руб', value: EAnnualTurnoverAvg.from5mTo10m },
  { label: '10-50 млн.руб', value: EAnnualTurnoverAvg.from10mTo50m },
  { label: '>50 млн.руб', value: EAnnualTurnoverAvg.moreThan50m }
];

export const AnnualTurnoverPage: FC = () => {
  const router = useRouter();
  const [storeRegisterAnnualTurnover] = useStoreRegisterAnnualTurnoverMutation();
  const { accountBrand } = useCurrentAccount();

  const [annualTurnoverBtbAvg, setAnnualTurnoverBtbAvg] = useState<IOption['value'][]>(() =>
    accountBrand?.annual_turnover_btb_avg ? [accountBrand.annual_turnover_btb_avg] : []
  );
  const [annualTurnoverBtcAvg, setAnnualTurnoverBtcAvg] = useState<IOption['value'][]>(() =>
    accountBrand?.annual_turnover_btc_avg ? [accountBrand.annual_turnover_btc_avg] : []
  );

  const handleStore = async () => {
    if (annualTurnoverBtbAvg.length && annualTurnoverBtcAvg.length) {
      try {
        const response = await storeRegisterAnnualTurnover({
          annual_turnover_btb_avg: annualTurnoverBtbAvg[0] as EAnnualTurnoverAvg,
          annual_turnover_btc_avg: annualTurnoverBtcAvg[0] as EAnnualTurnoverAvg
        }).unwrap();

        if (response.success) {
          router.push('/welcome/brand/about');
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  useEffect(() => {
    if (accountBrand) {
      setAnnualTurnoverBtbAvg(
        accountBrand.annual_turnover_btb_avg ? [accountBrand.annual_turnover_btb_avg] : []
      );
      setAnnualTurnoverBtcAvg(
        accountBrand.annual_turnover_btc_avg ? [accountBrand.annual_turnover_btc_avg] : []
      );
    }
  }, [accountBrand]);

  return (
    <WelcomeLayout step="3" steps="6" heading="Расскажите немного о своем бизнесе">
      <div className={s.container}>
        <Text style="p1" className={s.subtitle}>
          Каков ваш средний годовой оборот B2B?
        </Text>

        <RectangleOptionsList
          className={s.row}
          value={annualTurnoverBtbAvg}
          onChange={setAnnualTurnoverBtbAvg}
          items={annualTurnoverBtbAvgOptions}
        />

        <Text style="p1" className={s.subtitle}>
          Каков ваш средний годовой оборот B2C?
        </Text>

        <RectangleOptionsList
          className={s.row}
          value={annualTurnoverBtcAvg}
          onChange={setAnnualTurnoverBtcAvg}
          items={annualTurnoverBtcAvgOptions}
        />

        <div className={s.btnsRow}>
          <Button
            className="uix-x-button-secondary uix-x-button-margin-top-large"
            element={Link}
            href="/welcome/brand/retailers"
          >
            НАЗАД
          </Button>

          <Button
            className="uix-x-button-thirdly uix-x-button-margin-top-large"
            disabled={!annualTurnoverBtbAvg.length || !annualTurnoverBtcAvg.length}
            onClick={handleStore}
          >
            ДАЛЕЕ
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
