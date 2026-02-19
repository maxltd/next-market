import { FC } from 'react';

import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownPrice.module.scss';

export const MobileFilterDropdownPrice: FC = () => {
  return (
    <MobileFilterDropdown filterName="Цена">
      <div className={s.row}>
        <DropdownSimple
          preset="default"
          placeholder="Равно"
          options={[
            { label: 'Равно', value: 'равно' },
            { label: 'Не равно', value: 'не равно' },
            { label: 'Меньше чем', value: 'меньше чем' },
            { label: 'Больше чем', value: 'больше чем' },
            { label: 'Меньше или равно', value: 'меньше или равно' }
          ]}
        />

        <SmartTextField className={s.textfield} preset="input" />
      </div>
    </MobileFilterDropdown>
  );
};
