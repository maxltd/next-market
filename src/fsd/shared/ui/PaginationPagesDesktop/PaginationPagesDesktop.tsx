import { FC } from 'react';

import { ChevronLeftIcon } from '../../assets/icons/ChevronLeftIcon';

import s from './PaginationPagesDesktop.module.scss';

interface IPaginationDesktop {}

// const COUNT_PAGES = 5; будет отслеживать кол-во страниц

export const PaginationPagesDesktop: FC<IPaginationDesktop> = ({}) => {
  // const [] = useState();

  return (
    <div className={s.wrapper}>
      <ChevronLeftIcon />

      <span className={s.active}>1</span>

      <span>2</span>

      <span>3</span>

      <ChevronLeftIcon />
    </div>
  );
};
