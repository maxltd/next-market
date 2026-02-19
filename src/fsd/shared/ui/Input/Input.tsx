import { Text } from '@/fsd/shared/ui/Typography/Text';
import { ChangeEvent, ForwardedRef, ReactNode, forwardRef, useCallback } from 'react';

import { OkayIcon } from '../../assets/icons/OkayIcon';

import { ErrorIcon } from '../../assets/icons/ErrorIcon';
import s from './Input.module.scss';

interface IProps {
  label?: string;
  placeholder?: string;
  className?: string;
  classNameLabel?: string;
  classNameOptionalValue?: string;
  type?: 'text' | 'textarea' | 'number';
  rightValidation?: boolean;
  value?: string | null;
  error?: string | null;
  errorText?: boolean;
  optionalValue?: string;
  optionalText?: string | ReactNode;
  formFieldClassName?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

type TRef = HTMLInputElement | HTMLTextAreaElement;

export const Input = forwardRef<TRef, IProps>(
  (
    {
      label,
      placeholder,
      className,
      value,
      type = 'text',
      classNameLabel,
      formFieldClassName,
      classNameOptionalValue,
      rightValidation,
      error,
      errorText,
      optionalValue,
      optionalText,
      disabled,
      onChange
    },
    ref
  ) => {
    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (onChange) {
          onChange(e.target.value);
        }
      },
      [onChange]
    );

    return (
      <div
        className={`${s.formField} ${error ? s.formFieldError : ''} ${formFieldClassName || ''}`}
      >
        {!!label && <label className={`${s.label} ${classNameLabel || ''}`}>{label}</label>}

        <div className={s.wrapper}>
          {type === 'textarea' ? (
            <textarea
              ref={ref as ForwardedRef<HTMLTextAreaElement>}
              value={value ?? ''}
              placeholder={placeholder}
              className={`${s.input}  ${disabled && s.disabled} ${className || ''}`}
              onChange={handleChange}
              disabled={Boolean(disabled)}
            />
          ) : (
            <input
              autoComplete="off"
              ref={ref as ForwardedRef<HTMLInputElement>}
              type={type}
              value={value ?? ''}
              placeholder={placeholder}
              className={`${s.input} ${disabled ? s.disabled : ''} ${className || ''}`}
              onChange={handleChange}
              disabled={Boolean(disabled)}
            />
          )}

          <div className={s.row}>
            {!!rightValidation && <OkayIcon className={s.rowSvgValidation} />}

            {error && (
              <ErrorIcon style={{ display: error ? 'block' : 'none' }} className={s.errorIcon} />
            )}

            {!!optionalValue && (
              <p className={`${s.value} ${classNameOptionalValue}`}>{optionalValue}</p>
            )}
          </div>

          {!!optionalText && <Text className={s.optionalText}>{optionalText}</Text>}

          {!!errorText && <p className={s.errorText}>{error}</p>}
        </div>
      </div>
    );
  }
);

Input.displayName = 'Input';
