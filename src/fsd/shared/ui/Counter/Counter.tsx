import clsx from 'clsx';
import { FC, useEffect, useState } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';

import { PlusIcon } from '../../assets/icons/PlusIcon';
import { MinusIcon } from '../Modal/OrderDetailsModal/icons/MinusIcon';

import s from './Counter.module.scss';

interface IProps {
  value?: number;
  minValue?: number;
  maxValue?: number;
  className?: string;
  classNameMinusIcon?: string;
  classNamePlusIcon?: string;
  disabled?: boolean;
  onChange?: (value: number) => void;
}

export const Counter: FC<IProps> = ({
  value,
  minValue,
  maxValue,
  className = '',
  classNameMinusIcon = '',
  classNamePlusIcon = '',
  disabled,
  onChange
}) => {
  const [count, setCount] = useState(value ?? 0);

  useEffect(() => {
    if (value !== undefined) {
      setCount(value);
    }
  }, [value]);

  return (
    <div className={clsx(s.wrapper, disabled && s.disabled, className)}>
      <div
        className={s.toggle}
        onClick={() => {
          const newValue = Math.max(count - 1, minValue ?? 0);

          setCount(newValue);

          onChange && onChange(newValue);
        }}
      >
        <MinusIcon className={clsx(s.minusIcon, classNameMinusIcon)} />
      </div>

      <Text className={s.count}>{count}</Text>

      <div
        className={s.toggle}
        onClick={() => {
          const newValue = Math.max(Math.min(count + 1, maxValue ?? count + 1), 0);

          setCount(newValue);

          onChange && onChange(newValue);
        }}
      >
        <PlusIcon className={clsx(s.plusIcon, classNamePlusIcon)} />
      </div>
    </div>
  );
};
