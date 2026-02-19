import { FC, ReactNode, useState } from 'react';

import { CaretDownFilledIcon } from '@/uix/icons/CaretDownFilledIcon';

import s from './MobileFilterDropdown.module.scss';

interface IProps {
  children?: ReactNode;
  filterName: string;
}

export const MobileFilterDropdown: FC<IProps> = ({ children, filterName }) => {
  const [opened, setOpened] = useState(false);

  return (
    <div className={s.wrapper}>
      <div className={`${s.item} ${opened ? s.active : ''}`} onClick={() => setOpened(!opened)}>
        <div className={s.row}>
          <p>{filterName}</p>

          <CaretDownFilledIcon className={`${s.icon} ${opened ? s.activeIcon : ''}`} />
        </div>
      </div>

      {!!opened && <div className={s.children}>{children}</div>}
    </div>
  );
};
