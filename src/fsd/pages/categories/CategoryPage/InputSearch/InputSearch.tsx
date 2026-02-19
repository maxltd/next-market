import { FC, useState } from 'react';

import { SearchIcon } from '@/fsd/shared/assets/icons/SearchIcon';

import s from './InputSearch.module.scss';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';

interface IProps {
  placeholder?: string;
}

export const InputSearch: FC<IProps> = ({ placeholder }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={`${s.searchContainer} ${searchQuery ? s.autocompleteEnabled : ''}`}>
      <label className={`${s.label} CommonInputSearch`}>
        <input placeholder={placeholder} onInput={(e) => setSearchQuery((e.target as HTMLInputElement).value)} />

        {
          searchQuery ?
            <CloseIcon className={s.closeIcon} onClick={() => setSearchQuery('')} /> :
            <SearchIcon />
        }
      </label>

      <div className={s.autocompleteContainer}>
        <div className={s.autocompleteItem}>I<span className={s.highlight}>tem</span> 1</div>

        <div className={s.autocompleteItem}>Q<span className={s.highlight}>tem</span> 2</div>

        <div className={s.autocompleteItem}>W<span className={s.highlight}>tem</span> 3</div>
      </div>
    </div>
  );
};
