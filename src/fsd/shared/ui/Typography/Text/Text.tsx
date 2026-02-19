import { FC, ReactNode } from 'react';

import s from './Text.module.scss';

type TStyle = 'p1' | 'p1Regular' | 'p2' | 'p2Italic' | 'p3' | 'p4' | 'p4Bold' | 'p5' | 'p6' | 'p7';

interface IProps {
  children: ReactNode;
  style?: TStyle;
  className?: string;
  onClick?: () => void;
}

export const Text: FC<IProps> = ({ children, style = 'p3', className, onClick }) => {
  const classNames = {
    p1: s.p1,
    p1Regular: s.p1Regular,
    p2: s.p2,
    p2Italic: s.p2Italic,
    p3: s.p3,
    p4: s.p4,
    p4Bold: s.p4Bold,
    p5: s.p5,
    p6: s.p6,
    p7: s.p7
  };

  return (
    <p onClick={onClick} className={`${className || ''} ${s.text}  ${classNames[style]} `}>
      {children}
    </p>
  );
};
