import { FC } from 'react';
import s from './ProductTextStatus.module.scss';

type TStatus = 'loading' | 'publish' | 'error' | 'not';

interface IProps {
  status: TStatus;
}

export const ProductTextStatus: FC<IProps> = ({ status }) => {
  let text = '';

  switch (status) {
    case 'loading':
      text = 'В обработке';

      break;

    case 'error':
      text = 'Ошибка';

      break;

    case 'not':
      text = 'Не опубликован';

      break;

    case 'publish':
      text = 'Опубликовано';
      break;

    default:
      text = '';
  }
  return <p className={`${s.text} ${s[status]}`}>{text}</p>;
};
