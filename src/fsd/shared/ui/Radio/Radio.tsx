import { Radio as RadioUI } from '@mantine/core';
import { FC } from 'react';

import classes from './Radio.module.scss';

interface IRadio {
  label?: string;
  disabled?: boolean;
  className?: string;
  value?: string | number | readonly string[] | undefined;
}

export const Radio: FC<IRadio> = ({ label, value, disabled, className }) => {
  return (
    <RadioUI
      size="md"
      label={label}
      value={value}
      disabled={disabled}
      className={className}
      classNames={classes}
    />
  );
};
