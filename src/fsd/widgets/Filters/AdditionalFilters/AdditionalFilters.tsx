import { FC } from 'react';

import { InputDropdown } from '@/fsd/shared/ui/InputDropdown';

import s from './AdditionalFilters.module.scss';

export const AdditionalFilters: FC = () => {
  return (
    <InputDropdown className={s.wrapper} title='Дополнительные фильтры' dropdownChildren={<p>Popover</p>} />
  );
};
