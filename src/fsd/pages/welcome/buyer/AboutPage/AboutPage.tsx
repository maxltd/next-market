import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';
import PhoneInput from 'react-phone-input-2';

import { useStoreRegisterAboutMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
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
  const { accountBuyer, refetchCurrentAccount } = useCurrentAccount();

  const formConfig = useMemo(
    () => ({
      defaultValues: {
        name: accountBuyer?.name ?? '',
        surname: accountBuyer?.surname ?? '',
        phone: accountBuyer?.phone ?? '',
        email: accountBuyer?.email ?? '',
        site: accountBuyer?.site ?? ''
      },
      validators: {
        name: [isNotEmpty({ message: 'Укажите ваше имя', trim: true })],
        surname: [isNotEmpty({ message: 'Укажите вашу фамилию', trim: true })]
      }
    }),
    [accountBuyer]
  );

  const { values, controllers, resetErrors, setApiErrors } = useForm(formConfig);

  const handleSaveProduct = useCallback(async () => {
    try {
      const response = await storeRegisterAbout({
        name: values.name as string,
        surname: values.surname as string,
        phone: values.phone as string,
        email: values.email as string,
        site: values.site as string
      }).unwrap();

      if (response.success) {
        resetErrors();

        router.push('/welcome/buyer/company-details');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }

    refetchCurrentAccount();
  }, [values, router, resetErrors, setApiErrors, storeRegisterAbout, refetchCurrentAccount]);

  return (
    <WelcomeLayout step="4" steps="7" heading="Теперь немного о себе">
      <div className={s.form_AboutMe}>
        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.name}
            className={s.input}
            placeholder="Ваше имя"
            preset="input"
            label="Ваше имя*"
          />
        </div>

        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.surname}
            className={s.input}
            placeholder="Ваша фамилия"
            preset="input"
            label="Ваша фамилия*"
          />
        </div>

        <div className={s.inputWrapper}>
          <Text className={s.phonetext} style="p5">
            Номер телефона*
          </Text>

          <PhoneInput
            onChange={(value: string) => controllers.phone.onChange(value)}
            value={controllers.phone.value as string}
            country="ru"
            specialLabel="fsafas"
            containerClass={s.phoneConteiner}
            buttonClass={s.btnStyle}
            inputClass={s.phoneInputStyles}
          />
        </div>

        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.email}
            placeholder="Эл. почта"
            preset="input"
            label="Эл. почта*"
          />
        </div>

        <div className={s.inputWrapper}>
          <SmartTextField
            controller={controllers.site}
            placeholder="Ваш сайт"
            preset="input"
            label="Ваш сайт"
          />
        </div>
      </div>

      <div className={s.btns}>
        <Button preset="secondaryLink" href="/welcome/buyer/purchases">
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
    </WelcomeLayout>
  );
};
