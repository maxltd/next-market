import { Switch } from '@mantine/core';
import clsx from 'clsx';
import { ChangeEventHandler, FC } from 'react';

import s from './SwitchThin.module.scss';
import classes from './SwitchThinComponent.module.scss';

interface IProps {
  className?: string;
  disabled?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}

export const SwitchThin: FC<IProps> = ({ className, disabled, onChange }) => {
  return (
    <Switch
      className={clsx(s.switch, className)}
      classNames={classes}
      onChange={onChange}
      disabled={disabled}
    />
  );
};
