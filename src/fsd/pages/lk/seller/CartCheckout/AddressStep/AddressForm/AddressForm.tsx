import clsx from 'clsx';
import { FC, useMemo } from 'react';

import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import { InputText, Select } from '@/fsd/shared/ui';

import { useFormContext } from '../../formContext';

import s from './AddressForm.module.scss';

interface IProps {
  className?: string;
  formName: string;
}

export const AddressForm: FC<IProps> = ({ className, formName }) => {
  const { data: countriesData } = useGetCountriesQuery();

  const form = useFormContext();

  const countriesOptions = useMemo(
    () =>
      (countriesData ? countriesData.items : [])
        .filter((c) => c.name === 'Россия')
        .map((c) => ({
          value: c.id + '',
          label: c.name
        })),
    [countriesData]
  );

  return (
    <form name={formName} className={clsx(s.wrapper, className)}>
      <InputText
        label="Название компании"
        withAsterisk
        formProps={form.getInputProps(`${formName}.company_name`)}
        error={form.errors[`${formName}.company_name`]}
      />

      <div className={s.row}>
        <Select
          label="Страна"
          data={countriesOptions}
          withAsterisk
          boldArrow
          formProps={form.getInputProps(`${formName}.country_id`)}
        />

        <InputText
          label="Город"
          withAsterisk
          formProps={form.getInputProps(`${formName}.city`)}
          error={form.errors[`${formName}.city`]}
        />
      </div>

      <div className={s.row}>
        <InputText
          label="Почтовый индекс"
          withAsterisk
          formProps={form.getInputProps(`${formName}.postcode`)}
          error={form.errors[`${formName}.postcode`]}
        />

        <InputText
          label="Улица"
          withAsterisk
          formProps={form.getInputProps(`${formName}.street`)}
          error={form.errors[`${formName}.street`]}
        />
      </div>

      <div className={s.row}>
        <InputText
          label="Номер дома"
          withAsterisk
          formProps={form.getInputProps(`${formName}.house_number`)}
          error={form.errors[`${formName}.house_number`]}
        />

        <InputText
          label="Помещение"
          formProps={form.getInputProps(`${formName}.office`)}
          error={form.errors[`${formName}.office`]}
        />
      </div>
    </form>
  );
};
