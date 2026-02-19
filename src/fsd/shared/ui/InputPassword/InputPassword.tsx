import { CheckIcon, PasswordInput as PasswordInputUI } from '@mantine/core';
import { GetInputPropsReturnType } from '@mantine/form/lib/types';
import clsx from 'clsx';
import { FC, ReactNode } from 'react';

import { AlertCircleIcon } from '../../assets/icons/AlertCircleIcon';
import { EyeClosedIcon } from '../../assets/icons/EyeClosedIcon';
import { EyeIcon } from '../../assets/icons/EyeIcon';

import s from './InputPassword.module.scss';
import classes from './InputPasswordComponent.module.scss';

interface IProps {
  className?: string;
  label?: string;
  placeholder?: string;
  error?: ReactNode;
  description?: ReactNode;
  withAsterisk?: boolean;
  disabled?: boolean;
  formProps?: GetInputPropsReturnType;
  success?: boolean;
}

export const InputPassword: FC<IProps> = ({
  className,
  label,
  placeholder,
  error,
  description,
  withAsterisk,
  disabled,
  formProps,
  success
}) => {
  return (
    <PasswordInputUI
      className={clsx(s.outer, className)}
      classNames={classes}
      label={label}
      description={description}
      placeholder={placeholder}
      disabled={disabled}
      size="md"
      withAsterisk={withAsterisk}
      rightSection={
        error && !success ? <AlertCircleIcon /> : <CheckIcon /> ? success && <CheckIcon /> : null
      }
      visibilityToggleIcon={({ reveal }) => (reveal ? <EyeIcon /> : <EyeClosedIcon />)}
      {...formProps}
    />
  );
};
