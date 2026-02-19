import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import { FC, MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { useSignUpMutation } from '@/fsd/entities/auth/store/auth.api';
import { CheckmarkIcon } from '@/fsd/shared/assets/icons/CheckmarkIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { EasyAccessIcon } from '@/fsd/shared/assets/icons/EasyAccessIcon';
import { NewWholesaleClientsIcons } from '@/fsd/shared/assets/icons/NewWholesaleClientsIcons';
import { SavingTimeAndMoneyIcon } from '@/fsd/shared/assets/icons/SavingTimeAndMoneyIcon';
import { TValidationMappedErrors, extractSyntheticErrorFromApi } from '@/fsd/shared/helpers/errors';
import { Input } from '@/fsd/shared/ui/Input';
import { InputPasswordOld } from '@/fsd/shared/ui/InputPasswordOld';
import { LoginModal } from '@/fsd/shared/ui/Modal/LoginModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './RegistrationModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: (success: boolean) => void;
  userType: EUserType;
  initialEmailValues?: string | null;
}

interface IFormValues {
  company_title: string;
  city: string;
  email: string;
  password: string;
  repeatPassword: string;
}

let alreadyForceOpened = false;

export const RegistrationModal: FC<IProps> = ({
  opened,
  onClose,
  userType,
  initialEmailValues
}) => {
  const router = useRouter();
  const [signUp] = useSignUpMutation();
  const [updatedUserType, setUpdatedUserType] = useState(userType);
  const [isLoginOpened, setIsLoginOpened] = useState(false);

  const [forceOpenedUserType, setForceOpenedUserType] = useState<EUserType | null>(null);
  const [isForceOpened, setIsForceOpened] = useState(false);

  const currentUserType = forceOpenedUserType || updatedUserType;
  const isBuyer = currentUserType === EUserType.buyer;

  const handleUserTypeChange = () => {
    if (isBuyer) {
      setUpdatedUserType(EUserType.brand);
    } else {
      setUpdatedUserType(EUserType.buyer);
    }
  };

  const { control, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      company_title: '',
      city: '',
      email: initialEmailValues || '',
      password: '',
      repeatPassword: ''
    }
  });

  const [errors, setErrors] = useState<TValidationMappedErrors>({});

  const modalRef = useRef<HTMLDivElement | null>(null);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose(false);
        setIsForceOpened(false);
        setTimeout(() => {
          setForceOpenedUserType(null);
        }, 300);
        reset({ company_title: '', city: '', email: '', password: '', repeatPassword: '' });
        setErrors({});
      }
    },
    [onClose, reset]
  );

  const onSubmit: SubmitHandler<IFormValues> = useCallback(
    async (data) => {
      if (data.password !== data.repeatPassword) {
        setErrors({ repeatPassword: 'Пароли не совпадают' });
        return;
      }
      try {
        const response = await signUp({ ...data, type: currentUserType }).unwrap();

        if (response.data?.accessToken) {
          setErrors({});

          await signIn('login', {
            token: response.data.accessToken,
            redirect: false
          });

          onClose(true);
          setIsForceOpened(false);
          setTimeout(() => {
            setForceOpenedUserType(null);
          }, 300);

          router.reload();
        } else {
          toast.error('Ошибка регистрации');
        }
      } catch (e) {
        const errors = extractSyntheticErrorFromApi(e);

        if (errors) {
          setErrors(errors.details || {});
        } else {
          console.error(e);

          toast.error('Ошибка регистрации');
        }
      }
    },
    [signUp, onClose, router, currentUserType]
  );

  useEffect(() => {
    setValue('email', initialEmailValues || '');
  }, [initialEmailValues, setValue]);

  useEffect(() => {
    if (!alreadyForceOpened) {
      const hashPart = router.asPath.split('#')[1];

      if (hashPart === 'sign-up-brand') {
        setForceOpenedUserType(EUserType.brand);
        setIsForceOpened(true);
        alreadyForceOpened = true;
      } else if (hashPart === 'sign-up-buyer') {
        setForceOpenedUserType(EUserType.buyer);
        setIsForceOpened(true);
        alreadyForceOpened = true;
      }
    }
  }, [router]);

  return (
    <>
      <div
        className={`${s.overlay} ${isForceOpened || opened ? s.modalVisible : ''}`}
        onClick={handelModalverlayClick}
        ref={modalRef}
      >
        <section className={s.modal}>
          {isBuyer ? (
            <article className={s.leftContent}>
              <Title type="h3" className={s.title}>
                Начните покупать на THE MONO!
              </Title>

              <figure
                className={s.image}
                style={{
                  backgroundImage: `url(/assets/images/Registration.png)`
                }}
              />

              <ul className={s.checklist}>
                <li className={s.checklistItem}>
                  <CheckmarkIcon />

                  <p className={s.checkItem}>Низкие минимальные суммы заказа</p>
                </li>

                <li className={s.checklistItem}>
                  <CheckmarkIcon />

                  <p className={s.checkItem}>Один счет при заказе у разных брендов</p>
                </li>

                <li className={s.checklistItem}>
                  <CheckmarkIcon />

                  <p className={s.checkItem}>Бесплатная доставка от 50 000 руб</p>
                </li>

                <li className={s.checklistItem}>
                  <CheckmarkIcon />

                  <p className={s.checkItem}>Возможность отсрочки платежа</p>
                </li>
              </ul>
            </article>
          ) : (
            <article className={s.leftContentBrand}>
              <Title type="h3" className={s.title}>
                Начните продавать на THE MONO!
              </Title>

              <div className={s.icons}>
                <NewWholesaleClientsIcons />

                <Title type="h5">Новые оптовые клиенты</Title>
              </div>

              <div className={s.icons}>
                <EasyAccessIcon />

                <Title type="h5">Надежность, скорость, гарантии</Title>
              </div>

              <div className={s.icons}>
                <SavingTimeAndMoneyIcon />

                <Title type="h5">Экономия времени и денег</Title>
              </div>
            </article>
          )}

          <div className={s.rightContent}>
            <CloseIcon
              className={s.closeIcon}
              onClick={() => {
                reset();
                onClose(false);
                setIsForceOpened(false);
                setTimeout(() => {
                  setForceOpenedUserType(null);
                }, 300);
                setErrors({});
              }}
            />

            <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name="company_title"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    rightValidation={!errors.company_title && field.value.length > 0}
                    className={s.input}
                    classNameLabel={s.inputLabel}
                    placeholder={isBuyer ? 'Название компании*' : 'Название бренда*'}
                    label={isBuyer ? 'Название компании*' : 'Название бренда*'}
                    error={errors.company_title}
                  />
                )}
              />

              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    rightValidation={!errors.city && field.value.length > 0}
                    className={s.input}
                    classNameLabel={s.inputLabel}
                    placeholder="Город*"
                    label="Город*"
                    error={errors.city}
                  />
                )}
              />

              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    rightValidation={!errors.email && !!field.value && field.value.length > 0}
                    className={s.input}
                    classNameLabel={s.inputLabel}
                    placeholder="Адрес электронной почты*"
                    label="Адрес электронной почты*"
                    error={errors.email}
                  />
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <InputPasswordOld
                    {...field}
                    classNameLabel={s.inputPasswordLabel}
                    className={s.InputPassword}
                    placeholder="Введите пароль"
                    label="Пароль*"
                    error={errors.password}
                  />
                )}
              />

              <Controller
                name="repeatPassword"
                control={control}
                render={({ field }) => (
                  <InputPasswordOld
                    {...field}
                    classNameLabel={s.inputPasswordLabel}
                    className={s.InputPassword}
                    placeholder="Введите пароль"
                    label="Повторите пароль*"
                    error={errors.repeatPassword}
                  />
                )}
              />

              {!!errors.email && (
                <Text style="p7" className={s.errorText}>
                  Неверная электронная почта
                </Text>
              )}

              <p className={s.agreement}>
                Регистрируясь, вы принимаете{' '}

                <a
                  href={
                    isBuyer
                      ? 'https://themono.notion.site/THE-MONO-fc75290457e3447d8bed7a9de6feb9fa'
                      : 'https://themono.notion.site/THE-MONO-9dac14cfff2c4de587a54bbbaea75b14'
                  }
                  target="_blank"
                >
                  соглашение об оказании услуг
                </a>

                . А также, соглашаетесь с{' '}

                <a
                  href="https://themono.notion.site/THE-MONO-223f7034a9ba46b2abe7fe82f38a90ef"
                  target="_blank"
                >
                  политикой обработки персональных данных
                </a>
                .
              </p>

              <input type="submit" value="ПРИСОЕДИНИТЬСЯ" className={s.joinButton} />
            </form>

            <nav className={s.navigation}>
              {isBuyer ? (
                <>
                  <div className={s.loginLink}>
                    Уже есть аккаунт?
                    <p className={s.link} onClick={() => setIsLoginOpened(true)}>
                      Авторизоваться
                    </p>
                  </div>

                  <div className={s.loginLink}>
                    Вы являетесь брендом?
                    <p className={s.link} onClick={handleUserTypeChange}>
                      Зарегистрируйтесь здесь
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className={s.loginLink}>
                    Уже есть аккаунт?
                    <p className={s.link} onClick={() => setIsLoginOpened(true)}>
                      Авторизоваться
                    </p>
                  </div>

                  <div className={s.loginLink}>
                    Вы покупатель?
                    <p className={s.link} onClick={handleUserTypeChange}>
                      Зарегистрируйтесь здесь
                    </p>
                  </div>
                </>
              )}
            </nav>
          </div>
        </section>
      </div>

      {!!isLoginOpened && (
        <LoginModal opened={isLoginOpened} onClose={() => setIsLoginOpened(false)} />
      )}
    </>
  );
};
