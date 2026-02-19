import { FC } from 'react';
import { CircleArrowRightFilledIcon } from '../../assets/icons/CircleArrowRightFilledIcon';
import { CircleArrowRightIcon } from '../../assets/icons/CircleArrowRightIcon';

import s from './CheckboxRadioNew.module.scss';

interface IProps {
  className?: string;
  text?: string;
  checked?: boolean;
  onClick?: () => void;
}

export const CheckboxRadioNew: FC<IProps> = ({ className, checked, onClick, text }) => {
  return (
    <div className={`${s.wrapperCheckbox} ${className}`} onClick={onClick}>
      {!!checked ? (
        <CircleArrowRightFilledIcon className={s.rounded} />
      ) : (
        <CircleArrowRightIcon className={s.rounded} />
      )}

      <span className={s.text}>{text}</span>
    </div>
  );
};
