import { FC } from 'react';
import { Divider as DividerUI } from '@mantine/core';
import clsx from 'clsx';

import classes from './DividerComponent.module.scss';
import s from './Divider.module.scss';

interface IProps {
  className?: string;
  noMargin?: boolean;
}

const color = '#9CA3AF33';

export const Divider: FC<IProps> = ({className, noMargin= false}) => (
  <DividerUI color={color} className={clsx(s.divider, noMargin && s.noMargin, className)} classNames={classes} />
);
