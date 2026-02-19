import { Text } from '@/fsd/shared/ui/Typography/Text';
import { FC, ReactNode } from 'react';
import s from './RadioOld.module.scss';

interface IProps {
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
  onChange?: () => void;
}

export const RadioOld: FC<IProps> = ({ children, className, onClick, onChange }) => {
  return (
    <div className={` ${s.label} ${className}`}>
      <label onClick={onClick} onChange={onChange}>
        <input type="checkbox" className={s.radio} />

        <span className={s.custom}></span>

        <Text className={s.text}>{children}</Text>
      </label>
    </div>
  );
};
