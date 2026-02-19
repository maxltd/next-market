import { FC } from 'react';

import { InputDropdown } from '@/fsd/shared/ui/InputDropdown';

import s from './SortFilter.module.scss';

export const SortFilter: FC = () => {
  return (
    <InputDropdown className={s.wrapper} title='Сортировать по' dropdownChildren={<p>Popover</p>} />
  );
};
