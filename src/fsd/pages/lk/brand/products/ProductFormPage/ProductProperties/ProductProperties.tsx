import { FC, useMemo } from 'react';

import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { DropdownSimple, TTDropdownSimpleOption } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { TFormControllers } from '@/uix/forms/types';

import s from './ProductProperties.module.scss';

interface IProps {
  controllers: TFormControllers;
}

const valuesOptions: TTDropdownSimpleOption[] = [
  { label: 'Ручная работа', value: 'Ручная работа' },
  { label: 'Ресайкл', value: 'Ресайкл' },
  { label: 'Органический', value: 'Органический' },
  { label: 'Ноль отходов', value: 'Ноль отходов' }
];

export const ProductProperties: FC<IProps> = ({ controllers }) => {
  const { data: countriesData } = useGetCountriesQuery();

  const countriesOptions = useMemo(
    () =>
      countriesData?.items.map<TTDropdownSimpleOption>((s) => ({
        label: s.name,
        value: s.id + ''
      })) || [],
    [countriesData]
  );

  return (
    <section className={s.section}>
      <div className={s.header}>
        <Title type="h5">Свойства продукта</Title>

        <p className={s.text}>Вес и габариты продукта. Установите те параметры, которые возможны</p>
      </div>

      <div className={s.table}>
        <DropdownSimple
          preset="default"
          label="Страна, где произведен товар"
          placeholder="Найдите и выберите варианты"
          controller={controllers.geo_country_produced_id}
          options={countriesOptions}
          helpText="Максимум одно значение"
        />

        <SmartTextField
          label="Город, где произведен товар"
          preset="input"
          controller={controllers.geo_city_produced}
        />

        <DropdownSimple
          preset="default"
          label="Ценности (такие как органика, ручная работа и т.д.)"
          placeholder="Найдите и выберите варианты"
          options={valuesOptions}
          controller={controllers.values}
          multiple
        />
      </div>
    </section>
  );
};
