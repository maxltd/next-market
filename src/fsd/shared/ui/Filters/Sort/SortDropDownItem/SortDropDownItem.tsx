import { FC, ReactNode } from 'react';

import s from './SortDropDownItem.module.scss';

interface IProps {
  children: ReactNode;
  className?: string;
}

export const SortDropDownItem: FC<IProps> = ({ children, className }) => {
  return <div className={`${s.content} ${className || ''}`}>{children}</div>;
};
