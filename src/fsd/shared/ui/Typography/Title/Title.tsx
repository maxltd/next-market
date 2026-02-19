import { createElement, FC, ReactNode } from 'react';
import s from './Title.module.scss';

type TType = 'h1' | 'h2' | 'h3' | 'h3Secondary' | 'h4' | 'h5' | 'h5Secondary' | 'h6' | 'h7';

interface IProps {
  type?: TType;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Title: FC<IProps> = ({ type = 'h3', children, className, onClick }) => {
  const classNames = {
    h1: s.h1,
    h2: s.h2,
    h3: s.h3,
    h3Secondary: s.h3Secondary,
    h4: s.h4,
    h5: s.h5,
    h5Secondary: s.h5Secondary,
    h6: s.h6
  };

  if (type === 'h3Secondary') {
    type = 'h3';
  }

  if (type === 'h5Secondary') {
    type = 'h5';
  }

  if (type === 'h7') {
    type = 'h6';
  }

  return createElement(
    type,
    { className: `${className || ''} ${s.heading} ${classNames[type]}`, onClick },
    children
  );
};
