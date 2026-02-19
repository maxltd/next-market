import clsx from 'clsx';
import { FC } from 'react';

import { ShieldIcon } from '@/fsd/shared/assets/icons/ShieldIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';

import s from './ProtectionPlate.module.scss';

interface IProps {
  className?: string;
}

export const ProtectionPlate: FC<IProps> = ({ className }) => (
  <div className={clsx(s.wrapper, className)}>
    <ShieldIcon width={36} height={36} />

    <Text>
      Узнайте больше о <a href="#">защите покупателей и безопасных платежах</a>
    </Text>
  </div>
);
