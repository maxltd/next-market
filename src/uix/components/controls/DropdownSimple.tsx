import { FC, ReactNode, SVGProps, useEffect, useMemo, useRef, useState } from 'react';

import type { TFormController, TValidator } from '../../forms/types';
import { validateValue } from '../../forms/validator';
import { CaretDownFilledIcon } from '../../icons/CaretDownFilledIcon';
import { IError } from '../../utils/errors';

export type TTDropdownSimpleOption = {
  label: ReactNode;
  value: string;
};

type DropdownTypes = 'default' | 'colored';

type TDropdownSimpleProps = {
  className?: string;
  placeholder?: string;
  errorIcon?: FC<SVGProps<SVGSVGElement>>;
  helpText?: string | null;
  status?: 'error' | null;
  controller?: TFormController | null;
  disabled?: boolean;
  label?: ReactNode;
  preset?: string;
  onChange?: (value: string | string[], error: IError | null | undefined) => void;
  value?: string | null;
  iconCaret?: FC<SVGProps<SVGSVGElement>>;
  iconCheckOption?: FC<SVGProps<SVGSVGElement>>;
  options: TTDropdownSimpleOption[];
  multiple?: boolean;
  validators?: TValidator[];
  type?: DropdownTypes;
};

export const presetsDropdownSimple: Record<string, Partial<TDropdownSimpleProps>> = {};

export const DropdownSimple: FC<TDropdownSimpleProps> = (props) => {
  const preset = (props.preset ? presetsDropdownSimple[props.preset] : null) || {};
  const disabled = props.disabled || preset.disabled;
  const label = props.label || preset.label;
  const multiple = props.multiple || preset.multiple;
  const controller = props.controller || preset.controller;
  const value = controller
    ? multiple
      ? ((controller.value || []) as string[])
      : ((controller.value || '') as string)
    : multiple
      ? ((props.value || []) as string[])
      : ((props.value || '') as string);
  const IconCaret = props.iconCaret || preset.iconCaret || CaretDownFilledIcon;
  const IconCheckOption = props.iconCheckOption || preset.iconCheckOption;
  const ErrorIcon = props.errorIcon || preset.errorIcon;
  const isEmpty = multiple ? !value || !(value as string[]).length : !value;
  const hasError =
    props.status === 'error' ||
    preset.status === 'error' ||
    Boolean(props.controller && props.controller.error);
  const helpText =
    props.helpText ||
    preset.helpText ||
    (props.controller && props.controller.error ? props.controller.error.message : null);
  const type = props.type ? props.type : 'default';

  const [isVisible, setIsVisible] = useState(false);

  const innerRef = useRef<HTMLDivElement | null>(null);

  const optionsMap = useMemo(
    () =>
      props.options.reduce<Record<string, ReactNode>>((acc, option) => {
        acc[option.value] = option.label;

        return acc;
      }, {}),
    [props.options]
  );

  useEffect(() => {
    if (typeof window !== 'undefined' && isVisible) {
      const handler = (e: Event) => {
        const target = e.target;

        if (target && innerRef.current && !innerRef.current.contains(target as Node)) {
          setIsVisible(false);
        }
      };

      document.body.addEventListener('click', handler);

      return () => {
        document.body.removeEventListener('click', handler);
      };
    }
  }, [isVisible]);

  return (
    <div
      className={
        'uix-dropdown-simple' +
        (disabled ? ' uix--disabled' : '') +
        (isVisible ? ' uix--visible' : '') +
        (props.status === 'error' || preset.status === 'error' || hasError ? ' uix--error' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '') +
        (type !== 'default' ? ' ' + type : '')
      }
    >
      {!!label && <div className="uix-dropdown-simple__label">{label}</div>}

      <div className="uix-dropdown-simple__inner" ref={innerRef}>
        <div
          className="uix-dropdown-simple__field"
          onClick={() => {
            setIsVisible((v) => !v);
          }}
        >
          <div className="uix-dropdown-simple__field-body">
            {isEmpty ? (
              <div className="uix-dropdown-simple__field-placeholder">
                {props.placeholder || preset.placeholder}
              </div>
            ) : (
              <div className="uix-dropdown-simple__field-values">
                {Array.isArray(value)
                  ? value.map((v) => optionsMap[v] || v).join(', ')
                  : optionsMap[value] || value}
              </div>
            )}
          </div>

          {hasError && ErrorIcon && (
            <div className="uix-dropdown-simple__field-error">
              <ErrorIcon />
            </div>
          )}

          <div className="uix-dropdown-simple__field-caret">
            <div className="uix-dropdown-simple__field-caret-icon">
              <IconCaret />
            </div>
          </div>
        </div>

        <div className="uix-dropdown-simple__dropdown">
          {props.options.map((o) => (
            <div
              key={o.value}
              className={
                'uix-dropdown-simple__dropdown-option' +
                ((multiple ? value.includes(o.value) : value === o.value) ? ' uix--selected' : '')
              }
              onClick={() => {
                let newValue: string | string[];

                if (multiple) {
                  const set = new Set(value);

                  if (set.has(o.value)) {
                    set.delete(o.value);
                  } else {
                    set.add(o.value);
                  }

                  newValue = Array.from(set);
                } else {
                  newValue = o.value;
                }

                const error = props.validators ? validateValue(newValue, props.validators) : null;

                if (controller) {
                  controller.onChange(newValue, error);
                } else if (props.onChange) {
                  props.onChange(newValue, error);
                }

                if (!multiple) {
                  setIsVisible(false);
                }
              }}
            >
              <div className="uix-dropdown-simple__dropdown-option-label">{o.label}</div>

              {IconCheckOption && (
                <div className="uix-dropdown-simple__dropdown-option-check">
                  <IconCheckOption />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {helpText && <div className="uix-dropdown-simple__help-text">{helpText}</div>}
    </div>
  );
};
