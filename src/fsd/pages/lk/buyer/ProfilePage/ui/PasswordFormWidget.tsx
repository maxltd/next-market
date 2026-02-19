import { useForm } from '@mantine/form';
import { FC, useCallback } from 'react';
import { toast } from 'react-toastify';

import { useStoreUserPasswordMutation } from '@/fsd/entities/auth/store/auth.api';
import { CardSimple, InputPassword } from '@/fsd/shared/ui';
import { Divider } from '@/fsd/shared/ui/Divider';
import { Button } from '@/uix/components/buttons';
import { extractErrorsFromApiPlain } from '@/uix/utils/errors';

import s from '../ProfilePage.module.scss';

const cardClasses = {
  outer: s.cardOuter,
  inner: s.cardInner
};

const initialValues = {
  password: '',
  password_new: '',
  password_new_confirm: ''
};

export const PasswordFormWidget: FC = () => {
  const [storeUserPassword] = useStoreUserPasswordMutation();

  const form = useForm({ initialValues });

  const handleSubmit = useCallback(async () => {
    try {
      const response = await storeUserPassword(form.values).unwrap();

      if (response.success) {
        form.clearErrors();
        form.initialize(initialValues);

        toast.success('Пароль успешно изменен');
      }
    } catch (e) {
      form.setErrors(extractErrorsFromApiPlain(e) ?? {});
    }
  }, [storeUserPassword, form]);

  return (
    <CardSimple heading="Пароль" classes={cardClasses}>
      <InputPassword
        className={s.input}
        label="Текущий пароль"
        placeholder="Введите пароль"
        formProps={form.getInputProps('password')}
      />

      <div className={s.blankPart} />

      <InputPassword
        className={s.input}
        label="Новый пароль"
        placeholder="Введите пароль"
        formProps={form.getInputProps('password_new')}
      />

      <InputPassword
        className={s.input}
        label="Повторите новый пароль"
        placeholder="Введите пароль"
        formProps={form.getInputProps('password_new_confirm')}
      />

      <Divider noMargin />

      <Button className="uix-x-button-thirdly uix-x-button-margin-left" onClick={handleSubmit}>
        обновить пароль
      </Button>
    </CardSimple>
  );
};
