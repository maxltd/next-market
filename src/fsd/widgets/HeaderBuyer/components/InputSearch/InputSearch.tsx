import { FC } from 'react';
import s from './InputSearch.module.scss';
import { SearchIcon } from './icons/SearchIcon';

interface IProps {
  placeholder?: string;
  classNamelabel?: string;
  className?: string;
}

export const InputSearch: FC<IProps> = ({ placeholder, className, classNamelabel }) => (
  <label className={`${s.label} ${classNamelabel || ''} CommonInputSearch`}>
    <input placeholder={placeholder} className={className} />

    <SearchIcon />
  </label>
);
