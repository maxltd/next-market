import { FC } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

import s from './Avatar.module.scss';

interface IProps {
  className?: string;
  onClick?: () => void;
  url?: string;
  description?: string;
  title?: string;
}

export const Avatar: FC<IProps> = ({
  className,
  onClick,
  url,
  description= 'description',
  title= 'title',
}) => (
  <div className={clsx(s.wrapper, className)} onClick={onClick}>
    <Image
      className={s.avatar}
      src={url || '/assets/images/stub.png'}
      width={32}
      height={32}
      alt="avatar image"
    />

    <div className={s.infoWrapper}>
      <p className={s.description}>{description}</p>

      <p className={s.title}>{title}</p>
    </div>
  </div>
);
