import { FC, useState, useCallback, ChangeEvent } from 'react';
import clsx from 'clsx';
import { Input } from '@mantine/core';

import { SearchIcon } from '@/fsd/shared/assets/icons/SearchIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import s from './InputSearch.module.scss';

interface IProps {
  className?: string;
  placeholder?: string;
}

export const InputSearch: FC<IProps> = ({className, placeholder}) => {
  const [value, setValue] = useState('');

  const handleChange = useCallback((value: string) => setValue(value), []);

  return (
    <Input
      className={clsx(s.input, className)}
      placeholder={placeholder}
      size="md"
      rightSectionPointerEvents="all"
      value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) => handleChange(event.currentTarget.value)}
      rightSection={value.length ? <CloseIcon className={s.close} onClick={() => handleChange('')} /> : <SearchIcon />}
    />
  );
};
