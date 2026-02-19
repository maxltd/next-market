import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';
import PhoneInput from 'react-phone-input-2';

import { useStoreRegisterAboutMutation } from '@/fsd/entities/brands/store/brand-register.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { isNotEmpty, useForm } from '@/uix/forms';

import 'react-phone-input-2/lib/style.css';
import s from './AboutPage.module.scss';

export const AboutPage: FC = () => {
  const router = useRouter();
  const [storeRegisterAbout] = useStoreRegisterAboutMutation();
  const { accountBrand, refetchCurrentAccount } = useCurrentAccount();

  const formConfig = useMemo(
    () => ({
      defaultValues: {
        name: accountBrand?.name ?? '',
        surname: accountBrand?.surname ?? '',
        phone: accountBrand?.phone ?? '',
        email: accountBrand?.email ?? '',
        site: accountBrand?.site ?? ''
      },
      validators: {
        name: [isNotEmpty({ message: 'Укажите ваше имя', trim: true })],
        email: [isNotEmpty({ message: 'Укажите вашу почту', trim: true })],
        phone: [isNotEmpty({ message: 'Укажите ваш номер телефона', trim: true })],
        surname: [isNotEmpty({ message: 'Укажите вашу фамилию', trim: true })]
      }
    }),
    [accountBrand]
  );

  const { values, controllers, resetErrors, setApiErrors } = useForm(formConfig);

  const handleSaveProduct = useCallback(async () => {
    try {
      const response = await storeRegisterAbout({
        name: values?.name as string,
        surname: values?.surname as string,
        phone: values?.phone as string,
        email: values?.email as string,
        site: values?.site as string
      }).unwrap();

      if (response.success) {
        resetErrors();

        router.push('/welcome/brand/company-details');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }

    refetchCurrentAccount();
  }, [values, router, resetErrors, setApiErrors, storeRegisterAbout, refetchCurrentAccount]);

  return (
    <WelcomeLayout step="4" steps="6" heading="Теперь немного о себе">
      <div className={s.container}>
        <div className={s.form}>
          <SmartTextField
            controller={controllers.name}
            placeholder="Ваше имя"
            preset="input"
            label="Ваше имя*"
          />

          <SmartTextField
            controller={controllers.surname}
            label="Ваша фамилия*"
            placeholder="Введите вашу фамилию"
            preset="input"
          />

          <div className={s.phoneInputContainer}>
            <Text className={s.phonetext} style="p5">
              Номер телефона*
            </Text>

            <PhoneInput
              onChange={(value: string) => controllers.phone.onChange(value)}
              value={controllers.phone.value as string}
              country="ru"
              buttonClass={s.phoneButton}
              inputClass={s.phoneInput}
            />
          </div>

          <SmartTextField
            controller={controllers.email}
            label="Эл. почта*"
            placeholder="Введите ваш email"
            preset="input"
          />

          <SmartTextField
            controller={controllers.site}
            label="Ваш сайт"
            placeholder="Укажите ссылку на ваш сайт"
            preset="input"
          />
        </div>

        <div className={s.btns}>
          <Button preset="secondaryLink" href="/welcome/brand/annual-turnover">
            НАЗАД
          </Button>

          <Button
            preset="thirdly"
            onClick={handleSaveProduct}
            disabled={!values.name || !values.surname || !values.phone || !values.email}
          >
            ДАЛЕЕ
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
