import { FC } from 'react';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownStatus.module.scss';

export const MobileFilterDropdownStatus: FC = () => {
  return (
    <MobileFilterDropdown filterName="Статус">
      <p className={s.item}>Статус</p>
    </MobileFilterDropdown>
  );
};
