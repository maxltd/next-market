import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';

import { useStoreRegisterDeliveryDetailsMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { isNotEmpty, useForm as useMyForm } from '@/uix/forms';

import s from './CompanyLocationPage.module.scss';

export const CompanyLocationPage: FC = () => {
  const router = useRouter();
  const [storeRegisterDeliveryDetails] = useStoreRegisterDeliveryDetailsMutation();
  const { accountBuyer, refetchCurrentAccount } = useCurrentAccount();

  const formConfig = useMemo(
    () => ({
      defaultValues: {
        delivery_postal_code: accountBuyer?.delivery_postal_code ?? '',
        delivery_city: accountBuyer?.delivery_city ?? '',
        delivery_address: accountBuyer?.delivery_address ?? '',
        delivery_address_comment: accountBuyer?.delivery_address_comment ?? ''
      },
      validators: {
        delivery_postal_code: [isNotEmpty({ message: 'Укажите почтовый индекс' })],
        delivery_city: [isNotEmpty({ message: 'Укажите город', trim: true })],
        delivery_address: [isNotEmpty({ message: 'Укажите адрес', trim: true })]
      }
    }),
    [accountBuyer]
  );

  const { values, controllers, resetErrors, setApiErrors } = useMyForm(formConfig);

  const handleSaveProduct = useCallback(async () => {
    try {
      const response = await storeRegisterDeliveryDetails({
        delivery_postal_code: values.delivery_postal_code as null,
        delivery_city: values.delivery_city as string,
        delivery_address: values.delivery_address as string,
        delivery_address_comment: values.delivery_address_comment as string
      }).unwrap();

      if (response.success) {
        resetErrors();
        refetchCurrentAccount();

        router.push('/welcome/buyer/favorite-categories');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }
  }, [
    values,
    refetchCurrentAccount,
    storeRegisterDeliveryDetails,
    router,
    resetErrors,
    setApiErrors
  ]);

  return (
    <WelcomeLayout step="6" steps="7" heading="Адрес доставки заказов и документов">
      <div className={s.form_details}>
        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.delivery_postal_code}
            className={s.input}
            placeholder="Индекс*"
            preset="input"
            label="Индекс*"
          />
        </div>

        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.delivery_city}
            className={s.input}
            placeholder="Город*"
            preset="input"
            label="Город*"
          />
        </div>

        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.delivery_address}
            className={s.input}
            placeholder="Адрес доставки* (улица, дом, офис/помещение)*"
            preset="input"
            label="Адрес доставки* (улица, дом, офис/помещение)*"
          />
        </div>

        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.delivery_address_comment}
            className={s.input}
            placeholder="Комментарий к адресу"
            preset="input"
            label="Комментарий к адресу"
          />
        </div>
      </div>

      <div className={s.btns}>
        <Button preset="secondaryLink" href="/welcome/buyer/company-details">
          НАЗАД
        </Button>

        <Button
          onClick={handleSaveProduct}
          className={`uix-x-button-thirdly ${s.btn_further}`}
          disabled={
            !values.delivery_postal_code || !values.delivery_city || !values.delivery_address
          }
        >
          ДАЛЕЕ
        </Button>
      </div>
    </WelcomeLayout>
  );
};
