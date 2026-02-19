import { FC, ReactNode, SVGProps, useEffect, useRef, useState } from 'react';

import type { TFormController, TValidator } from '@/uix/forms';
import { CaretDownFilledIcon } from '../../icons/CaretDownFilledIcon';
import { IError } from '../../utils/errors';

// eslint-disable-next-line import/no-unused-modules
export type TTDropdownPlateOption = {
  label: ReactNode;
  value: string;
};

type TDropdownPlateProps = {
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
  validators?: TValidator[];
  children?: ReactNode;
};

export const presetsDropdownPlate: Record<string, Partial<TDropdownPlateProps>> = {};

export const DropdownPlate: FC<TDropdownPlateProps> = (props) => {
  const preset = (props.preset ? presetsDropdownPlate[props.preset] : null) || {};
  const disabled = props.disabled || preset.disabled;
  const label = props.label || preset.label;
  const IconCaret = props.iconCaret || preset.iconCaret || CaretDownFilledIcon;
  const ErrorIcon = props.errorIcon || preset.errorIcon;
  const hasError =
    props.status === 'error' ||
    preset.status === 'error' ||
    Boolean(props.controller && props.controller.error);
  const helpText =
    props.helpText ||
    preset.helpText ||
    (props.controller && props.controller.error ? props.controller.error.message : null);

  const [isVisible, setIsVisible] = useState(false);

  const innerRef = useRef<HTMLDivElement | null>(null);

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
        'uix-dropdown-plate' +
        (disabled ? ' uix--disabled' : '') +
        (isVisible ? ' uix--visible' : '') +
        (props.status === 'error' || preset.status === 'error' || hasError ? ' uix--error' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
    >
      {!!label && <div className="uix-dropdown-plate__label">{label}</div>}

      <div className="uix-dropdown-plate__inner" ref={innerRef}>
        <div
          className="uix-dropdown-plate__field"
          onClick={() => {
            setIsVisible((v) => !v);
          }}
        >
          <div className="uix-dropdown-plate__field-body">
            <div className="uix-dropdown-plate__field-placeholder">
              {props.placeholder || preset.placeholder}
            </div>
          </div>

          {hasError && ErrorIcon && (
            <div className="uix-dropdown-plate__field-error">
              <ErrorIcon />
            </div>
          )}

          <div className="uix-dropdown-plate__field-caret">
            <div
              className={
                'uix-dropdown-plate__field-caret-icon ' +
                (isVisible ? 'uix-dropdown-plate__field-caret-icon-rotate' : '')
              }
            >
              <IconCaret />
            </div>
          </div>
        </div>

        <div className="uix-dropdown-plate__dropdown">{props.children}</div>
      </div>

      {helpText && <div className="uix-dropdown-plate__help-text">{helpText}</div>}
    </div>
  );
};
