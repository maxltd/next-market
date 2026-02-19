import Link from 'next/link';
import { FC, ReactNode } from 'react';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';

import s from './ReturnBackButton.module.scss';

interface IProps {
  className?: string;
  linkText: string;
  heading: string;
  href?: string;
  children?: ReactNode;
}

export const ReturnBackButton: FC<IProps> = ({ className, linkText, heading, href, children }) => (
  <div className={`${s.outer} ${className || ''}`}>
    <Link href={href || '#'} className={s.backLink}>
      <ArrowDownIcon />

      {linkText}
    </Link>

    <div className={s.headingRow}>
      <h3 className={s.heading}>{heading}</h3>

      {children}
    </div>
  </div>
);
