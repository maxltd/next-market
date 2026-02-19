import clsx from 'clsx';
import { FC } from 'react';

import { HeartFilledIcon } from '@/fsd/shared/assets/icons/HeartFilledIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { Button } from '@/uix/components/buttons';

import s from './ButtonFavorite.module.scss';

interface IProps {
  className?: string;
  onClick?: () => void;
  type?: 'icon' | 'button';
  isFavorite: boolean;
}

export const ButtonFavorite: FC<IProps> = ({ className, onClick, isFavorite, type = 'icon' }) => {
  if (type === 'button') {
    return (
      <Button
        preset="thirdly"
        onClick={() => {
          if (onClick) {
            onClick();
          }
        }}
      >
        {isFavorite ? (
          <HeartFilledIcon className={s.iconsHeart} />
        ) : (
          <HeartOutlineIcon className={s.iconsHeart} />
        )}

        {isFavorite ? 'удалить из избранного' : 'добавить в избранное'}
      </Button>
    );
  }

  return (
    <HeartOutlineIcon
      className={clsx(s.ButtonFavorite, className)}
      onClick={onClick}
      width={36}
      height={36}
    />
  );
};
