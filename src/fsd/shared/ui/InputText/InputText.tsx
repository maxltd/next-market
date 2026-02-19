import { CheckIcon, Input as InputUI } from '@mantine/core';
import { GetInputPropsReturnType } from '@mantine/form/lib/types';
import clsx from 'clsx';
import { FC, ReactNode } from 'react';

import { AlertCircleIcon } from '../../assets/icons/AlertCircleIcon';

import s from './InputText.module.scss';
import classes from './InputTextComponent.module.scss';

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

export const InputText: FC<IProps> = ({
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
    <InputUI.Wrapper
      className={clsx(s.inputWrapper, className)}
      classNames={classes}
      label={label}
      error={error || formProps?.error}
      description={description}
      withAsterisk={withAsterisk}
      inputWrapperOrder={['label', 'input', 'description', 'error']}
    >
      <InputUI
        classNames={classes}
        placeholder={placeholder}
        disabled={disabled}
        size="md"
        rightSection={
          error && !success ? <AlertCircleIcon /> : <CheckIcon /> ? success && <CheckIcon /> : null
        }
        {...formProps}
      />
    </InputUI.Wrapper>
  );
};
