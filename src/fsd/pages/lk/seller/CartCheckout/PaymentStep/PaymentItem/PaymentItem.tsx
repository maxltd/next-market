import { Radio } from '@mantine/core';
import clsx from 'clsx';
import { FC, useCallback } from 'react';

import { EOrderPaymentType } from '@/fsd/entities/orders/model/order';

import { config } from './config';

import s from './PaymentItem.module.scss';
import classes from './RadioComponent.module.scss';

interface IProps {
  className?: string;
  method: EOrderPaymentType;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export const PaymentItem: FC<IProps> = ({ className, method, disabled, onChange }) => {
  const currentMethod = config[method];

  const handleClick = useCallback(
    () => (disabled ? null : onChange(currentMethod.value)),
    [currentMethod.value, disabled, onChange]
  );

  return (
    <div className={clsx(s.wrapper, disabled && s.disabled, className)} onClick={handleClick}>
      <Radio
        classNames={classes}
        value={currentMethod.value}
        label={currentMethod.name}
        disabled={disabled}
      />

      {currentMethod.icon && currentMethod.icon}
    </div>
  );
};
