import clsx from 'clsx';
import { FC, SVGProps, forwardRef, useCallback, useState } from 'react';
import Select, { OptionProps, StylesConfig } from 'react-select';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';

import { ArrowFilter } from '../Sort/ArrowFilter';

import s from './SelectUI.module.scss';

export interface IOption {
  label: string;
  value: string;
}

interface IProps {
  Icons?: FC<SVGProps<SVGSVGElement>>;
  defaultValue?: any;
  value?: any;
  classNameControl?: string;
  classNameOption?: string;
  classNameisSelectedOption?: string;
  classNameMenu?: string;
  options: IOption[];
  placeholder?: string;
  textLabel?: string;
  classNameLabel?: string;
  error?: string | null;
  isSearchable?: boolean;
  isLoading?: boolean;
  noOptionsMessage?: string;
  loadingMessage?: string;
  inputValue?: string;
  disabled?: boolean;
  onInputChange?: (value: string) => void;
  onChange?: (value: string | null) => void;
}

//сброс стилей
const customStyles: StylesConfig = {
  menu: () => ({}),
  control: () => ({}),
  option: () => ({})
};

type TRef = any;

export const SelectUI = forwardRef<TRef, IProps>(
  (
    {
      Icons,
      defaultValue,
      value,
      placeholder,
      options,
      classNameisSelectedOption,
      classNameControl,
      classNameMenu,
      classNameOption,
      textLabel,
      classNameLabel = '',
      error,
      isSearchable,
      isLoading,
      noOptionsMessage,
      loadingMessage,
      inputValue,
      disabled,
      onInputChange,
      onChange
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);

    const dropdownIndicator = () =>
      Icons ? (
        <Icons className={s.svg} />
      ) : (
        <ArrowFilter className={isOpen ? s.svgOpen : s.svgClose} />
      );

    const customOption = (props: OptionProps) => {
      return (
        <div
          {...props.innerProps}
          className={clsx(
            s.option,
            classNameOption,
            props.isSelected && s.selectedOption,
            props.isSelected && classNameisSelectedOption
          )}
        >
          {props.label}

          {props.isSelected && <CheckIcon className={s.checkIcon} />}
        </div>
      );
    };

    const customComponents = {
      DropdownIndicator: dropdownIndicator,
      Option: customOption
    };

    const handleMenuOpen = useCallback(() => setIsOpen(true), []);

    const handleMenuClose = useCallback(() => setIsOpen(false), []);

    return (
      <div>
        {Boolean(textLabel) && <p className={clsx(s.text, classNameLabel)}>{textLabel}</p>}

        <Select
          ref={ref}
          defaultValue={defaultValue}
          options={options}
          value={value}
          classNamePrefix="react-select"
          placeholder={placeholder}
          components={customComponents}
          onChange={(option) => {
            if (onChange) {
              onChange((option as IOption | null)?.value ?? null);
            }
          }}
          classNames={{
            control: () => clsx(s.control, classNameControl),
            menu: () => clsx(s.menu, classNameMenu)
          }}
          styles={customStyles}
          onMenuOpen={handleMenuOpen}
          onMenuClose={handleMenuClose}
          isSearchable={isSearchable}
          isLoading={isLoading}
          noOptionsMessage={noOptionsMessage ? () => noOptionsMessage : undefined}
          loadingMessage={loadingMessage ? () => loadingMessage : undefined}
          inputValue={inputValue}
          onInputChange={onInputChange}
          isDisabled={disabled}
        />

        {Boolean(error) && <p className={s.errorText}>{error}</p>}
      </div>
    );
  }
);

SelectUI.displayName = 'SelectUI';
