import { FC } from 'react';

import { ChevronLeftIcon } from '../../assets/icons/ChevronLeftIcon';
import { SetPaginationCountButton } from '../SetPaginationCountButton';

import s from './SimplePagination.module.scss';

interface IProps {
  className?: string;
}

export const SimplePagination: FC<IProps> = ({ className }) => (
  <div className={`${s.pagination} ${className || ''}`}>
    <div className={s.pages}>
      <ChevronLeftIcon />

      <p>1</p>

      <ChevronLeftIcon className={s.svgRotate} />
    </div>

    <SetPaginationCountButton className={s.paginationDropdown} />

    {/* <DropdownSimple
    preset="default"
    placeholder="10 на странице"
    options={[
      { label: '10 на странице', value: '10 на странице' },
      { label: '100 на странице', value: '100 на странице' },
      { label: '250 на странице', value: '250 на странице' }
    ]}
  /> */}
  </div>
);
