import { FC, useState } from 'react';

import { Button } from '@/uix/components/buttons';

import { CaretDownFilledIcon } from '../../assets/icons/CaretDownFilledIcon';

import s from './CommonRedactButton.module.scss';

interface IProps {
  className?: string;
  onClickRedact?: () => void;
  onClickDelete?: () => void;
}

export const CommonRedactButton: FC<IProps> = ({
  className = '',
  onClickRedact,
  onClickDelete
}) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={className}>
      <Button
        className="uix-x-button-secondary uix-x-button-size-m"
        onClick={() => setIsActive(!isActive)}
      >
        редактировать <CaretDownFilledIcon className={s.caretIcon} />
      </Button>

      {!!isActive && (
        <div className={s.dropdown}>
          <div className={s.item} onClick={onClickRedact}>
            <p>Изменить товар</p>
          </div>

          <div className={s.item} onClick={onClickDelete}>
            <p className={s.delete}>Удалить</p>
          </div>
        </div>
      )}
    </div>
  );
};
