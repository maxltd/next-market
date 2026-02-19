import { Dispatch, FC, SetStateAction } from 'react';

import { ISortedItems } from '@/fsd/__mocks__/sortItems';

import { Checkbox } from '../../Checkbox/Checkbox';
import { ArrowFilter } from './ArrowFilter';

import s from './Sort.module.scss';

interface IProps {
  openPlate?: boolean;
  setOpenPlate?: Dispatch<SetStateAction<any>>;
  className?: string;
  items: ISortedItems[];
  title: string;
  hasCheckbox?: boolean;
  onClick?: () => void;
}

export const Sort: FC<IProps> = ({
  openPlate,
  setOpenPlate,
  items,
  hasCheckbox = false,
  title,
  className,
  onClick
}) => {
  const handleClick = () => {
    if (setOpenPlate) setOpenPlate((openPlate: any) => !openPlate);
  };

  return (
    <div className={`${s.container} ${className || ''}`} onClick={onClick}>
      <p className={s.title} onClick={handleClick}>
        <span>{title}</span>

        <ArrowFilter className={openPlate ? s.svg : ''} />
      </p>

      <div className={s.wrapper}>
        <div className={openPlate ? s.dropdownActive : s.dropdown}>
          <ul className={s.list}>
            {items.map((item) => (
              <li className={s.item} key={item.name}>
                <span>{item.name}</span>

                {!!hasCheckbox && <Checkbox size="sm" className={s.checkbox} />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
