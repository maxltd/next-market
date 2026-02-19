import clsx from 'clsx';
import { FC, ReactNode } from 'react';

import s from './CardSimple.module.scss';

interface IProps {
  classes?: Record<string, string>;
  heading?: ReactNode;
  children?: ReactNode;
}

export const CardSimple: FC<IProps> = ({ classes = {}, heading, children }) => {
  return (
    <section className={clsx(s.outer, classes.outer)}>
      {heading && <div className={clsx(s.heading, classes.heading)}>{heading}</div>}

      <div className={clsx(s.inner, classes.inner)}>{children}</div>
    </section>
  );
};
