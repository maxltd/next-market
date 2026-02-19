import { FC } from 'react';

import { InputDropdown } from '@/fsd/shared/ui/InputDropdown';

// import { useFormContext } from '../form-context';

import s from './PriceFilter.module.scss';

export const PriceFilter: FC = () => {
  // const form = useFormContext();

  return (
    <InputDropdown className={s.wrapper} title="Цена" dropdownChildren={<p>Popover</p>} />
  );
};
