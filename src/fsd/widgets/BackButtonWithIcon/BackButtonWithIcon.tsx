import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import Link from 'next/link';
import React, { FC, ReactNode } from 'react';

import s from './BackButtonWithIcon.module.scss';

interface IProps {
  children?: ReactNode | ReactNode[];
}

export const BackButtonWithIcon: FC<IProps> = ({ children }) => (
  <div className={s.wrapperButton}>
    <div className={s.flex}>
      <Link href="/" className={s.main}>
        Главная
      </Link>

      <ArrowRightIcon />

      {Array.isArray(children)
        ? children.map((child, index, array) => (
            <React.Fragment key={index}>
              {index > 0 && <ArrowRightIcon />}

              {index === array.length - 1 ? <div className={s.lastChild}>{child}</div> : child}
            </React.Fragment>
          ))
        : children}
    </div>
  </div>
);
