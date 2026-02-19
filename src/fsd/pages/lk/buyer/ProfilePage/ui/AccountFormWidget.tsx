import { useForm } from '@mantine/form';
import { FC, useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';

import { IBuyerProfile } from '@/fsd/entities/buyers/model/buyer-profile';
import { IBuyerAccountRequest } from '@/fsd/entities/buyers/model/buyer-profile.http';
import { useStoreAccountInfoMutation } from '@/fsd/entities/buyers/store/buyer-profile-owned.api';
import { CardSimple, InputPhone, InputText } from '@/fsd/shared/ui';
import { Divider } from '@/fsd/shared/ui/Divider';
import { Button } from '@/uix/components/buttons';
import { extractErrorsFromApiPlain } from '@/uix/utils/errors';

import s from '../ProfilePage.module.scss';

const cardClasses = {
  outer: s.cardOuter,
  inner: s.cardInner
};

interface IProps {
  profile: IBuyerProfile | null;
}

export const AccountFormWidget: FC<IProps> = ({ profile }) => {
  const [storeAccountInfo] = useStoreAccountInfoMutation();

  const form = useForm<IBuyerAccountRequest>({
    initialValues: {
      name: undefined,
      surname: undefined,
      account_tg_link: undefined,
      phone: undefined
    }
  });

  const handleSubmit = useCallback(async () => {
    try {
      const response = await storeAccountInfo(form.values).unwrap();

      if (response.success) {
        form.clearErrors();

        toast.success('Данные успешно сохранены');
      }
    } catch (e) {
      form.setErrors(extractErrorsFromApiPlain(e) ?? {});

      toast.error('Проверьте корректность заполнения формы');
    }
  }, [storeAccountInfo, form]);

  useEffect(() => {
    if (profile) {
      form.initialize({
        name: profile.name || undefined,
        surname: profile.surname || undefined,
        account_tg_link: profile.account_tg_link || undefined,
        phone: profile.phone || undefined
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, form.initialize]);

  return (
    <CardSimple heading="Аккаунт" classes={cardClasses}>
      <InputText
        className={s.input}
        label="Имя"
        placeholder="Введите ваше имя"
        formProps={form.getInputProps('name')}
      />

      <InputText
        className={s.input}
        label="Фамилия"
        placeholder="Введите вашу фамилию"
        formProps={form.getInputProps('surname')}
      />

      <InputText
        className={s.input}
        label="Ваш telegram"
        placeholder="@username"
        formProps={form.getInputProps('account_tg_link')}
      />

      <InputPhone
        label="Номер телефона"
        className={s.input}
        formProps={form.getInputProps('phone')}
      />

      <Divider noMargin />

      <Button className="uix-x-button-thirdly uix-x-button-margin-left" onClick={handleSubmit}>
        Сохранить информацию об Аккаунте
      </Button>
    </CardSimple>
  );
};
