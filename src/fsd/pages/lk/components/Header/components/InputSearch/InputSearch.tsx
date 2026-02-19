import { FC } from 'react';

import { SearchIcon } from './icons/SearchIcon';

import s from './InputSearch.module.scss';

interface IProps {
  placeholder?: string;
}

export const InputSearch: FC<IProps> = ({ placeholder }) => (
  <label className={`${s.label} CommonInputSearch`}>
    <input placeholder={placeholder} />

    <SearchIcon />
  </label>
);
