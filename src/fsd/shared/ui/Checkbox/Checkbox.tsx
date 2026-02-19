import { Checkbox as CheckboxUI } from '@mantine/core';
import { GetInputPropsReturnType } from '@mantine/form/lib/types';
import clsx from 'clsx';
import { ChangeEvent, FC } from 'react';

import s from './Checkbox.module.scss';
import classes from './CheckboxComponent.module.scss';

interface IProps {
  label?: string;
  disabled?: boolean;
  checked?: boolean;
  className?: string;
  size?: 'md' | 'sm';
  formProps?: GetInputPropsReturnType;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const Checkbox: FC<IProps> = ({
  label,
  disabled,
  onChange,
  checked,
  className,
  formProps,
  size = 'md'
}) => {
  return (
    <CheckboxUI
      indeterminate={false}
      className={clsx(s.checkbox, className)}
      classNames={classes}
      checked={formProps ? formProps.value : checked}
      onChange={onChange}
      label={label}
      disabled={disabled}
      size={size}
      color="white.4"
      iconColor="green.7"
      {...formProps}
    />
  );
};
