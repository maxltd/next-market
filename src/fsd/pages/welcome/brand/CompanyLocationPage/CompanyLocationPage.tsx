import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';

import { useStoreRegisterCompanyAddressMutation } from '@/fsd/entities/brands/store/brand-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Checkbox } from '@/fsd/shared/ui';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { useForm } from '@/uix/forms';

import s from './CompanyLocationPage.module.scss';

export const CompanyLocationPage: FC = () => {
  const router = useRouter();
  const [storeRegisterCompanyAddress] = useStoreRegisterCompanyAddressMutation();
  const { accountBrand, refetchCurrentAccount } = useCurrentAccount();

  const formConfig = useMemo(
    () => ({
      defaultValues: {
        address_same_as_legal: accountBrand?.address_same_as_legal ?? false,
        address_postal_code: accountBrand?.address_postal_code ?? null,
        address_city: accountBrand?.address_city ?? null,
        delivery_address: accountBrand?.delivery_address ?? null,
        delivery_address_comment: accountBrand?.delivery_address_comment ?? null
      }
    }),
    [accountBrand]
  );

  const { values, controllers, resetErrors, setApiErrors } = useForm(formConfig);

  const isNextBtnDisabled =
    !values.address_same_as_legal &&
    (!values.address_postal_code || !values.address_city || !values.delivery_address);

  const handleSaveData = useCallback(async () => {
    try {
      const response = await storeRegisterCompanyAddress({
        address_same_as_legal: values.address_same_as_legal as boolean,
        address_postal_code: values.address_postal_code as null,
        address_city: values.address_city as null,
        delivery_address: values.delivery_address as null,
        delivery_address_comment: values.delivery_address_comment as null
      }).unwrap();

      if (response.success) {
        resetErrors();

        router.push('/welcome/brand/success');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }

    refetchCurrentAccount();
  }, [
    values,
    router,
    resetErrors,
    setApiErrors,
    storeRegisterCompanyAddress,
    refetchCurrentAccount
  ]);

  return (
    <WelcomeLayout step="6" steps="6" heading="Где находится ваша компания?">
      <div className={s.container}>
        <Checkbox
          label="Совпадает с юридическим адресом"
          checked={!!controllers.address_same_as_legal.value}
          onChange={(e) => {
            controllers.address_same_as_legal.onChange(e.target.checked);
          }}
        />

        <div className={s.columns}>
          <SmartTextField
            disabled={values.address_same_as_legal as boolean}
            controller={controllers.address_postal_code}
            placeholder="Введите индекс"
            preset="input"
            label="Индекс*"
          />

          <SmartTextField
            disabled={values.address_same_as_legal as boolean}
            controller={controllers.address_city}
            placeholder="Введите город"
            preset="input"
            label="Город*"
          />

          <SmartTextField
            disabled={values.address_same_as_legal as boolean}
            controller={controllers.delivery_address}
            placeholder="Введите адрес доставки (документов, заказов)"
            preset="input"
            label="Адрес доставки* (улица, дом, офис/помещение)"
          />

          <SmartTextField
            disabled={values.address_same_as_legal as boolean}
            controller={controllers.delivery_address_comment}
            placeholder="Напишите комментарий, если есть"
            label="Комментарий к адресу"
            preset="input"
          />
        </div>
      </div>

      <div className={s.btns}>
        <Button preset="secondaryLink" href="/welcome/brand/company-details">
          НАЗАД
        </Button>

        <Button preset="thirdly" onClick={handleSaveData} disabled={isNextBtnDisabled}>
          ДАЛЕЕ
        </Button>
      </div>
    </WelcomeLayout>
  );
};
