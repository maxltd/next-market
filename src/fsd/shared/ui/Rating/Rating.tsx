import { MantineSize, Rating as RatingUI } from '@mantine/core';
import clsx from 'clsx';
import { FC } from 'react';

import s from './Rating.module.scss';

interface IProps {
  className?: string;
  withoutNumbers?: boolean;
  value?: number;
  readOnly?: boolean;
  size?: MantineSize;
}

export const Rating: FC<IProps> = ({
  className,
  withoutNumbers = false,
  value = 4,
  readOnly = false,
  size = 'sm'
}) => {
  return (
    <div className={clsx(s.rating, className)}>
      <RatingUI size={size} fractions={2} value={value} count={5} readOnly={readOnly} />

      {!withoutNumbers && <p>{value}</p>}
    </div>
  );
};
