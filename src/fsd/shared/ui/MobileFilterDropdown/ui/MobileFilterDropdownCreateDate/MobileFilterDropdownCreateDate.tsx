import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { FC } from 'react';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownCreateDate.module.scss';

export const MobileFilterDropdownCreateDate: FC = () => {
  return (
    <MobileFilterDropdown filterName="Создан в">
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

        <SmartTextField preset="input" type="date" className={s.textfield} />
      </div>
    </MobileFilterDropdown>
  );
};
