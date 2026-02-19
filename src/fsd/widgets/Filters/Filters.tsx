import clsx from 'clsx';
import { FC } from 'react';

import { InputSearch } from '@/fsd/shared/ui/InputSearch';
import { AdditionalFilters } from './AdditionalFilters';
import { PriceFilter } from './PriceFilter';
import { ReleasedFilter } from './ReleasedFilter';
import { SortFilter } from './SortFilter';
import { FormProvider, useForm } from './form-context';

import s from './Filters.module.scss';

interface IProps {
  className?: string;
}

export const Filters: FC<IProps> = ({ className }) => {
  const form = useForm({
    initialValues: {
      price: null
    }
  });

  return (
    <FormProvider form={form}>
      <form className={clsx(s.wrapper, className)}>
        <div className={s.inputWrapper}>
          <InputSearch placeholder="Поиск заказов" />
        </div>

        <PriceFilter />

        <ReleasedFilter />

        <AdditionalFilters />

        <SortFilter />
      </form>
    </FormProvider>
  );
};
