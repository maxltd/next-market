import { ChangeEvent, forwardRef, useCallback, useState } from 'react';

import { EyeClosedIcon } from '../../assets/icons/EyeClosedIcon';
import { EyeIcon } from '../../assets/icons/EyeIcon';
import { Okay } from '../../assets/icons/Okay';

import s from './InputPasswordOld.module.scss';

interface IProps {
  label?: string;
  placeholder?: string;
  value?: string;
  className?: string;
  classNameLabel?: string;
  br?: boolean;
  isSuccess?: boolean;
  error?: string | null;
  onChange?: (value: string) => void;
}

type TRef = HTMLInputElement;

export const InputPasswordOld = forwardRef<TRef, IProps>(
  (
    {
      label,
      placeholder,
      value,
      onChange,
      className,
      classNameLabel = '',
      br,
      isSuccess = false,
      error
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleIconVisability = useCallback(() => {
      setIsVisible((isVisible) => !isVisible);
    }, []);

    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
          onChange(e.target.value);
        }
      },
      [onChange]
    );

    return (
      <div className={`${s.formField} ${error !== undefined ? s.formFieldError : ''}`}>
        <label className={classNameLabel}>{label}</label>

        {br && <br />}

        <div className={s.inputWrapper}>
          <input
            autoComplete="current-password"
            ref={ref}
            type={isVisible ? 'text' : 'password'}
            placeholder={placeholder}
            className={`${s.input} ${className || ''}`}
            value={value}
            onChange={handleChange}
          />

          <div className={s.icon}>
            {isSuccess && <Okay className={s.okay} />}

            <span onClick={handleIconVisability}>
              {isVisible ? <EyeIcon /> : <EyeClosedIcon />}
            </span>
          </div>
        </div>
      </div>
    );
  }
);

InputPasswordOld.displayName = 'InputPassword';
