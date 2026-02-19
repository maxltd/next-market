import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, MouseEvent, useCallback, useRef, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { useSignIn } from '@/fsd/entities/auth/hooks/useSignIn';
import { RegistrationModal } from '@/fsd/pages/home/HomeGuestsDarkPage/modal/RegistrationModal';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { TValidationMappedErrors, extractSyntheticErrorFromApi } from '@/fsd/shared/helpers/errors';
import { Button } from '@/uix/components/buttons';

import { Checkbox } from '../../Checkbox/Checkbox';
import { Input } from '../../Input';
import { InputPasswordOld } from '../../InputPasswordOld';
import { PasswordRecoveryModal } from '../PasswordRecoveryModal';

import s from './LoginModal.module.scss';

interface IProps {
  opened?: boolean;
  onClose: () => void;
}

interface IFormValues {
  email: string;
  password: string;
}

const isValidEmail = (email: string): boolean => {
  return /\S+@\S+\.\S+/.test(email);
};

export const LoginModal: FC<IProps> = ({ opened, onClose }) => {
  const router = useRouter();
  const { signIn } = useSignIn();
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const [, setErrors] = useState<TValidationMappedErrors>({});
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isRecoveryModalVisible, setIsRecoveryModalVisible] = useState(false);
  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);

  const modalRef = useRef<HTMLDivElement | null>(null);

  const handleResetForm = useCallback(() => {
    reset({
      email: '',
      password: ''
    });

    setEmailError(null);
    setPasswordError(null);
    setErrors({});
  }, [reset]);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();

        handleResetForm();
      }
    },
    [onClose, handleResetForm]
  );

  const handleModals = () => {
    setIsRecoveryModalVisible(true);
  };

  const onSubmit: SubmitHandler<IFormValues> = useCallback(
    async (values) => {
      try {
        if (!isValidEmail(values.email)) {
          setEmailError('Некорректный формат email');
          return;
        }

        if (!values.password) {
          setPasswordError('Введите пароль');
          return;
        }

        const result = await signIn({ ...values, remember: true });

        if (result) {
          if (result.error) {
            setErrors(result.error.details || { email: result.error.message });
          } else {
            setErrors({});
            setEmailError(null);
            onClose();

            router.reload();
          }
        }
      } catch (e) {
        const errors = extractSyntheticErrorFromApi(e);

        if (errors) {
          setErrors(errors.details || {});
        } else {
          console.error(e);

          toast.error('Ошибка авторизации');
        }
      }
    },
    [signIn, onClose, router]
  );

  return (
    <div
      onClick={handelModalverlayClick}
      ref={modalRef}
      className={`${s.overlay} ${opened ? s.modalVisible : ''}`}
    >
      <section className={s.container}>
        <div className={s.header}>
          <h3 className={s.title}>Войти</h3>

          <CloseIcon
            className={s.closeIcon}
            onClick={() => {
              onClose();
              handleResetForm();
            }}
          />
        </div>

        <p className={s.description}>
          Для входа в личный кабинет авторизуйтесь. <br />

          {'Еще нет учетной записи? '}

          <span className={s.registerLink} onClick={() => setIsRegisterModalVisible(true)}>
            Зарегистрируйтесь.
          </span>
        </p>

        <RegistrationModal
          userType={EUserType.buyer}
          opened={isRegisterModalVisible}
          onClose={() => setIsRegisterModalVisible(false)}
        />

        <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                className={s.InputEmail}
                placeholder="Ваш email"
                label="Эл. почта"
                error={emailError}
                onChange={(value) => {
                  setEmailError(isValidEmail(value) ? null : 'Некорректный формат email');
                  field.onChange(value);
                }}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <InputPasswordOld
                className={`${s.InputPassword} ${passwordError ? s.InputError : ''}`}
                {...field}
                placeholder="Введите пароль"
                label="Пароль"
                onChange={(value) => {
                  setPasswordError(value ? null : 'Введите пароль');
                  field.onChange(value);
                }}
              />
            )}
          />

          <p className={s.forgotPassword} onClick={handleModals}>
            Забыли Пароль?
          </p>

          <PasswordRecoveryModal
            opened={isRecoveryModalVisible}
            onClose={() => setIsRecoveryModalVisible(false)}
          />

          {(!!emailError || !!passwordError) && (
            <div className={s.errorBlock}>
              <p className={s.errorText}>{emailError ?? passwordError}</p>
            </div>
          )}

          <div className={s.checkboxForm}>
            <Checkbox
              size="sm"
              label="Оставаться в системе"
              checked={checkboxChecked}
              onChange={() => setCheckboxChecked(!checkboxChecked)}
            />
          </div>

          <Button className="uix-x-button-thirdly special" type="submit">
            ВОЙТИ
          </Button>
        </form>

        <Link className={s.sellLink} href="/increasing-sales" target="_blank">
          Хотите продавать на THE MONO?
        </Link>
      </section>
    </div>
  );
};
