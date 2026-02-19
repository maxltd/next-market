import { FC, useState } from 'react';

import { Button } from '@/uix/components/buttons';

import { CaretDownFilledIcon } from '../../assets/icons/CaretDownFilledIcon';

import s from './SetPaginationCountButton.module.scss';

interface IProps {
  onClick?: () => void;
  className?: string;
}

export const SetPaginationCountButton: FC<IProps> = ({ onClick, className }) => {
  const [isButtonOpened, setIsButtonOpened] = useState(false);

  const toggleButtonOpened = () => {
    setIsButtonOpened(!isButtonOpened);
  };

  return (
    <span className={`${s.wrapper}  ${className || ''}`} onClick={onClick}>
      <Button preset="secondary" className="uix-x-button-size-m" onClick={toggleButtonOpened}>
        10 на странице <CaretDownFilledIcon className={s.icon} />
      </Button>

      {!!isButtonOpened && (
        <div className={s.menu}>
          <div className={s.item}>10 на странице</div>

          <div className={s.item}>100 на странице</div>

          <div className={s.item}>250 на странице</div>
        </div>
      )}
    </span>
  );
};
