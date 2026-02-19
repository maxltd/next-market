import { ComboboxData, MultiSelect as MultiSelectUI } from '@mantine/core';
import { GetInputPropsReturnType } from '@mantine/form/lib/types';
import clsx from 'clsx';
import { FC } from 'react';

import { ArrowBold } from '@/fsd/shared/assets/icons/ArrowBold';

import s from './MultiSelect.module.scss';
import classes from './MultiSelectComponent.module.scss';

interface IProps {
  className?: string;
  label?: string;
  placeholder?: string;
  error?: string;
  data: ComboboxData;
  boldArrow?: boolean;
  withAsterisk?: boolean;
  disabled?: boolean;
  formProps?: GetInputPropsReturnType;
  defaultValue?: string[];
  value?: string;
  onChange?: (value: string[] | null) => void;
}

export const MultiSelect: FC<IProps> = ({
  className,
  label,
  placeholder,
  error,
  data,
  boldArrow,
  withAsterisk,
  disabled,
  formProps,
  defaultValue,
  value,
  onChange
}) => {
  return (
    <MultiSelectUI
      className={clsx(s.select, className)}
      classNames={classes}
      label={label}
      placeholder={placeholder}
      error={error}
      data={data}
      checkIconPosition="right"
      rightSection={boldArrow && <ArrowBold />}
      withAsterisk={withAsterisk}
      disabled={disabled}
      size="md"
      defaultValue={defaultValue}
      value={value}
      onChange={onChange}
      {...formProps}
    />
  );
};
