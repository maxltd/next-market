import { FC } from 'react';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import s from './ProductListHeader.module.scss';
import { InputSearch } from '@/fsd/pages/categories/CategoryPage/InputSearch/InputSearch';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';

export const ProductListHeader: FC = () => {
  return (
    <section>
      <div className={s.productHeaderSection}>
        <div className={s.inputContainer}>
          <InputSearch placeholder="Введите название товара" />
        </div>

        <div className={s.countContainer}>
          <Text>
            Кол-во товаров:
          </Text>

          <span> 2037</span>
        </div>

        <div className={s.sortContainer}>
          <Text>
            Сортировать по:
          </Text>

          <DropdownSimple options={[{ value: 'asc', label: 'По возрастанию' }, { value: 'desc', label: 'По убыванию' }]}
                          iconCaret={ArrowDownIcon} placeholder="Избранное" className={s.dropdownSimple} />
        </div>
      </div>
    </section>
  );
};
