import { FC, ReactNode } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';

import s from './StatusProduct.module.scss';

type TStatus = 'marketplace' | 'branded';

interface IProps {
  status: TStatus;
  text: ReactNode;
  className?: string;
}

export const StatusProduct: FC<IProps> = ({ status, text, className = '' }) => {
  switch (status) {
    case 'marketplace':
      break;

    case 'branded':
      break;

    default:
      null;
  }

  return (
    <Text style="p7" className={`${s[status]} ${className}`}>
      {text}
    </Text>
  );
};
