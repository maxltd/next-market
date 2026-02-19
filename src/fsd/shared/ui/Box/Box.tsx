import { FC, ReactNode } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './Box.module.scss';

interface IProps {
  className?: string;
  classNameHeading?: string;
  classNameBoxContent?: string;
  children: ReactNode;
  heading?: string;
  onClick?: () => void;
}

export const Box: FC<IProps> = ({
  children,
  heading,
  className,
  classNameHeading,
  classNameBoxContent,
  onClick
}) => (
  <div className={`${s.box} ${className || ''}`} onClick={onClick}>
    {!!heading && (
      <Title type="h6" className={`${s.heading} ${classNameHeading || ''}`}>
        {heading}
      </Title>
    )}

    <div className={`${s.boxContent} ${classNameBoxContent || ''}`}>{children}</div>
  </div>
);
