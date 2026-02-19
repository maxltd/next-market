import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { ERangeSaleCountries, ERetailersCount } from '@/fsd/entities/brands/model/types';
import { useStoreRegisterRetailersCountMutation } from '@/fsd/entities/brands/store/brand-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/types/types';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { RectangleOptionsList } from '@/fsd/widgets/welcome/RectangleOptionsList';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './RetailersPage.module.scss';

const rangeSaleCountriesOptions: IOption[] = [
  { label: '1 страна', value: ERangeSaleCountries.countries1 },
  { label: '2 страны', value: ERangeSaleCountries.countries2 },
  { label: '3 страны', value: ERangeSaleCountries.countries3 },
  { label: '4 страны', value: ERangeSaleCountries.countries4 },
  { label: '5 стран', value: ERangeSaleCountries.countries5 },
  { label: 'Боллее 5 стран', value: ERangeSaleCountries.countriesMoreThan5 }
];

const retailersCurrentCountOptions: IOption[] = [
  { label: '1 - 5 розничных продавцов', value: ERetailersCount.from1to5 },
  { label: '5 - 25 ритейлеров', value: ERetailersCount.from5to25 },
  { label: '25 - 50 ритейлеров', value: ERetailersCount.from25to50 },
  { label: '50 - 100 ритейлеров', value: ERetailersCount.from50to100 },
  { label: '100 - 250 ритейлеров', value: ERetailersCount.from100to250 },
  { label: '250 - 500 ритейлеров', value: ERetailersCount.from250to500 },
  { label: 'Более 500 ритейлеров', value: ERetailersCount.moreThan500 }
];

export const RetailersPage: FC = () => {
  const router = useRouter();
  const [storeRegisterRetailersCount] = useStoreRegisterRetailersCountMutation();
  const { accountBrand } = useCurrentAccount();

  const [rangeSaleCountries, setRangeSaleCountries] = useState<IOption['value'][]>(() =>
    accountBrand?.range_sale_countries ? [accountBrand.range_sale_countries] : []
  );
  const [retailersCurrentCount, setRetailersCurrentCount] = useState<IOption['value'][]>(() =>
    accountBrand?.retailers_current_count ? [accountBrand.retailers_current_count] : []
  );

  const handleStore = async () => {
    if (rangeSaleCountries.length && retailersCurrentCount.length) {
      try {
        const response = await storeRegisterRetailersCount({
          range_sale_countries: rangeSaleCountries[0] as ERangeSaleCountries,
          retailers_current_count: retailersCurrentCount[0] as ERetailersCount
        }).unwrap();

        if (response.success) {
          router.push('/welcome/brand/annual-turnover');
        } else {
          toast.error('Ошибка: сохранить данные не удалось');
        }
      } catch (e) {
        console.error(e);
        toast.error('Ошибка: сохранить данные не удалось');
      }
    }
  };

  useEffect(() => {
    if (accountBrand) {
      setRangeSaleCountries(
        accountBrand.range_sale_countries ? [accountBrand.range_sale_countries] : []
      );
      setRetailersCurrentCount(
        accountBrand.retailers_current_count ? [accountBrand.retailers_current_count] : []
      );
    }
  }, [accountBrand]);

  return (
    <WelcomeLayout heading="Расскажите немного о своем бизнесе" step="2" steps="6">
      <div className={s.container}>
        <Text style="p1" className={s.subtitle}>
          В скольких странах вы в настоящее время продаете ритейлерам?
        </Text>

        <RectangleOptionsList
          className={s.row}
          value={rangeSaleCountries}
          onChange={setRangeSaleCountries}
          items={rangeSaleCountriesOptions}
        />

        <Text style="p1" className={s.subtitle}>
          Сколько розничных продавцов в настоящее время покупают товары у вас?
        </Text>

        <RectangleOptionsList
          className={s.row}
          value={retailersCurrentCount}
          onChange={setRetailersCurrentCount}
          items={retailersCurrentCountOptions}
        />

        <div className={s.btnRow}>
          <Button
            preset="secondary"
            onClick={() => {
              router.push('/welcome/brand/business-categories');
            }}
          >
            назад
          </Button>

          <Button
            preset="thirdly"
            disabled={!rangeSaleCountries.length || !retailersCurrentCount.length}
            onClick={handleStore}
          >
            далее
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
