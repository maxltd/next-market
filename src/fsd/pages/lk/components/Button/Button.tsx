import { FC } from 'react';

import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';

import s from './Button.module.scss';

interface IProps {
  onClick?: () => void;
  type: 'invoice' | 'pay' | 'download';
}

export const Button: FC<IProps> = ({ type, onClick }) => {
  let buttonText = '';

  switch (type) {
    case 'pay':
      buttonText = 'ОПЛАТИТЬ';
      break;
    case 'invoice':
      buttonText = 'СЧЁТ-ФАКТУРА';
      break;
    case 'download':
      buttonText = 'CКАЧАТЬ';
      break;

    default:
      buttonText = 'СЧЁТ-ФАКТУРА';
  }

  return (
    <button onClick={onClick} className={`${s[type]}`}>
      {type === 'pay' ? (
        <>
          <BasketIcon />

          {buttonText}
        </>
      ) : (
        buttonText
      )}
    </button>
  );
};
