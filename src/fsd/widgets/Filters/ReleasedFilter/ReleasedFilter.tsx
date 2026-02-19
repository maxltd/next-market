import { FC } from 'react';

import { InputDropdown } from '@/fsd/shared/ui/InputDropdown';

import s from './ReleasedFilter.module.scss';

export const ReleasedFilter: FC = () => {
  return (
    <InputDropdown className={s.wrapper} title='Опубликовано' dropdownChildren={<p>Popover</p>} />
  );
};
