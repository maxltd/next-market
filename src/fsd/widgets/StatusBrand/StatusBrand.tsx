import { FC, ReactNode } from 'react';

import s from './StatusBrand.module.scss';

// export type TStatusBrand = 'notPublished' | 'inProgress' | 'published' | 'error';

interface IProps {
  state: 'notPublished' | 'inProgress' | 'published' | 'error';
  text: ReactNode;
  className?: string;
}

export const StatusBrand: FC<IProps> = ({
  state = 'notPublished',
  text = 'text',
  className = ''
}) => {
  const classes = {
    notPublished: s.notPublished,
    inProgress: s.inProgress,
    published: s.published,
    error: s.error
  };

  return <p className={`${classes[state]} ${s.state} ${className}`}>{text}</p>;
};
