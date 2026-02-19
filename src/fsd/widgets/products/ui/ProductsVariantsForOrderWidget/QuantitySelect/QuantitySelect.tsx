import { FC, useCallback, useState } from 'react';

import { ShoppingCartIcon } from '@/fsd/shared/assets/icons/ShoppingCartIcon';
import { Select } from '@/fsd/shared/ui';
import { writeRange } from '@/fsd/shared/utils/writeRange';
import { Button } from '@/uix/components/buttons';

import s from '../ProductsVariantsForOrderWidget.module.scss';

interface IProps {
  quantity: number | undefined;
}

export const QuantitySelect: FC<IProps> = ({ quantity }) => {
  const selectData = quantity ? writeRange(quantity) : [];
  const [selectValue, setSelectValue] = useState<string | null>('0');
  const isButtonDisabled = !quantity || selectValue === '0';

  const onSubmit = useCallback(() => {
    setSelectValue('0');
  }, []);

  return (
    <div className={s.row}>
      <div className={s.sort}>
        {quantity ? (
          <Select
            data={selectData}
            value={String(selectValue)}
            onChange={setSelectValue}
            boldArrow
          />
        ) : (
          '-'
        )}
      </div>

      <Button
        preset="secondary"
        className={s.button}
        disabled={isButtonDisabled}
        onClick={onSubmit}
      >
        <ShoppingCartIcon /> ДОБАВИТЬ
      </Button>
    </div>
  );
};
