import { FC } from 'react';

import { InputSearch } from '@/fsd/pages/categories/CategoryPage/InputSearch/InputSearch';
import { Checkbox } from '@/fsd/shared/ui';
import { DropdownPlate } from '@/uix/components/controls/DropdownPlate';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import Slider from '@/uix/components/controls/Slider';
import { IUseFormProps, useForm } from '@/uix/forms';

import s from './FiltersSection.module.scss';

const formConfig: IUseFormProps = {
  defaultValues: {
    brandName: '',
    sort: 'desc',
    minOrder: '',
    minOrderSum: '',
    deliveryTime: '',
    location: '',
    // price: {},
    value: false,
    certificates: '',
    popular: false,
    offer: ''
  }
};

export const FiltersSection: FC = () => {
  const { controllers } = useForm(formConfig);

  return (
    <div className={s.gridContainer}>
      <div className={s.gridItem}>
        <InputSearch placeholder={'Введите название бренда'} />
      </div>

      <div className={s.gridItem + ' ' + s.gridItemEmpty}></div>

      <div className={s.gridItem}>
        <DropdownSimple
          preset="default"
          placeholder="Сортировать"
          options={[
            { label: 'По убыванию', value: 'desc' },
            { label: 'По возрастанию', value: 'asc' }
          ]}
          controller={controllers.sort}
        />
      </div>

      <div className={s.gridItem}>
        <DropdownPlate preset="default" placeholder="Цена">
          <Slider min={0} max={30000} minVal={1} maxVal={7} label="Цена" />
        </DropdownPlate>
      </div>

      <div className={s.gridItem}>
        <DropdownSimple
          preset="default"
          placeholder="Минимальный заказ"
          options={[
            { label: 'По убыванию', value: 'desc' },
            { label: 'По возрастанию', value: 'asc' }
          ]}
          controller={controllers.minOrder}
        />
      </div>

      <div className={s.gridItem}>
        <DropdownSimple
          preset="default"
          placeholder="Сроки поставки"
          options={[
            { label: 'По убыванию', value: 'desc' },
            { label: 'По возрастанию', value: 'asc' }
          ]}
          controller={controllers.deliveryTime}
        />
      </div>

      <div className={s.gridItem}>
        <DropdownSimple
          preset="default"
          placeholder="Расположение бренда"
          options={[
            { label: 'По убыванию', value: 'desc' },
            { label: 'По возрастанию', value: 'asc' }
          ]}
          controller={controllers.location}
        />
      </div>

      <div className={s.gridItem}>
        <DropdownSimple
          preset="default"
          placeholder="Ценность"
          options={[
            { label: 'По убыванию', value: 'desc' },
            { label: 'По возрастанию', value: 'asc' }
          ]}
          controller={controllers.value}
        />
      </div>

      <div className={s.gridItem}>
        <DropdownSimple
          preset="default"
          placeholder="Сертификаты"
          options={[
            { label: 'По убыванию', value: 'desc' },
            { label: 'По возрастанию', value: 'asc' }
          ]}
          controller={controllers.certificates}
        />
      </div>

      <Checkbox
        size="sm"
        checked={!!controllers.popular.value}
        onChange={() => controllers.popular.onChange(!controllers.popular.value)}
        className={s.gridItemWithBg}
        label="Популярный поставщик"
      />

      <Checkbox
        size="sm"
        checked={!!controllers.offer.value}
        onChange={() => controllers.offer.onChange(!controllers.offer.value)}
        className={s.gridItemWithBg}
        label="Выгодное предложение"
      />
    </div>
  );
};
