import { Input as InputUI } from '@mantine/core';
import { GetInputPropsReturnType } from '@mantine/form/lib/types';
import clsx from 'clsx';
import { FC, ReactNode } from 'react';
import PhoneInput from 'react-phone-input-2';

import 'react-phone-input-2/lib/style.css';

import s from './InputPhone.module.scss';
import classes from './InputPhoneComponent.module.scss';

const COUNTRIES = {
  ru: 'ru',
  by: 'by',
  az: 'az',
  kz: 'kz',
  kg: 'kg',
  md: 'md',
  tj: 'tj',
  tm: 'tm',
  uz: 'uz',
  ua: 'ua'
};

const LOCALIZATIONS = {
  [COUNTRIES.ru]: 'Российская Федерация',
  [COUNTRIES.by]: 'Республика Беларусь',
  [COUNTRIES.az]: 'Республика Азербайджан',
  [COUNTRIES.kz]: 'Республика Казахстан',
  [COUNTRIES.kg]: 'Кыргызская Республика',
  [COUNTRIES.md]: 'Республика Молдова',
  [COUNTRIES.tj]: 'Республика Таджикистан',
  [COUNTRIES.tm]: 'Туркменистан',
  [COUNTRIES.uz]: 'Республика Узбекистан',
  [COUNTRIES.ua]: 'Украина'
};

const AVAILABLE_COUNTRIES = Object.values(COUNTRIES);

interface IProps {
  className?: string;
  value?: string;
  label?: string;
  error?: ReactNode;
  description?: ReactNode;
  withAsterisk?: boolean;
  formProps?: GetInputPropsReturnType;
  onChange?: (value: string) => void;
}

export const InputPhone: FC<IProps> = ({
  className,
  label,
  error,
  description,
  withAsterisk,
  formProps,
  value,
  onChange
}) => {
  return (
    <InputUI.Wrapper
      className={clsx(s.inputWrapper, className)}
      classNames={classes}
      label={label}
      error={error || formProps?.error}
      description={description}
      withAsterisk={withAsterisk}
      inputWrapperOrder={['label', 'input', 'description', 'error']}
    >
      <PhoneInput
        country={COUNTRIES.ru}
        onlyCountries={AVAILABLE_COUNTRIES}
        localization={LOCALIZATIONS}
        value={value || formProps?.value}
        onChange={onChange || formProps?.onChange}
        containerClass={s.wrapper}
        inputClass={s.input}
        buttonClass={s.button}
        onFocus={formProps?.onFocus}
        onBlur={formProps?.onBlur}
      />
    </InputUI.Wrapper>
  );
};
