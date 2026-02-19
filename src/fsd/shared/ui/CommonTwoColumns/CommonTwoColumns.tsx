import clsx from 'clsx';
import { FC, ReactNode } from 'react';

import s from './CommonTwoColumns.module.scss';

interface IProps {
  title: string;
  discription: string;
  children: ReactNode;
  boxheading?: ReactNode | string;
  className?: string;
}

export const CommonTwoColumns: FC<IProps> = ({
  title,
  discription,
  children,
  boxheading,
  className
}) => {
  return (
    <div className={clsx(s.wrapper, className)}>
      <div className={s.description}>
        <h3>{title}</h3>

        <p>{discription}</p>
      </div>

      <div className={s.whitebox}>
        {boxheading && <h3 className={s.heading}>{boxheading}</h3>}

        <div className={s.inner}>{children}</div>
      </div>
    </div>
  );
};
