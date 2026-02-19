import { ChangeEvent, FC, ReactNode } from 'react';

import type { TFormController } from '../../forms/types';
import type { IError } from '../../utils/errors';

type TRadioButtonProps = {
  className?: string;
  controller?: TFormController | null;
  disabled?: boolean;
  label?: ReactNode;
  preset?: string;
  onChange?: (
    value: boolean,
    error: IError | null | undefined,
    event: ChangeEvent<HTMLInputElement>
  ) => void;
  value?: string | boolean | null;
  checked?: boolean | null;
};

export const presetsRadioButton: Record<string, Partial<TRadioButtonProps>> = {};

export const RadioButton: FC<TRadioButtonProps> = (props) => {
  const preset = (props.preset ? presetsRadioButton[props.preset] : null) || {};
  const disabled = props.disabled || preset.disabled;
  const label = props.label || preset.label;
  const controller = props.controller || preset.controller;
  const value = props.value;
  const checked =
    props.checked ||
    (value !== null && value !== undefined && controller && controller.value === value) ||
    false;

  return (
    <label
      className={
        'uix-radio-button' +
        (disabled ? ' uix--disabled' : '') +
        (checked ? ' uix--checked' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
    >
      <input
        type="radio"
        className="uix-radio-button__input"
        checked={checked}
        onChange={(e) => {
          const isChecked = e.target.checked;

          if (props.controller) {
            props.controller.onChange(value, null);
          } else if (props.onChange) {
            props.onChange(isChecked, null, e);
          }
        }}
      />

      <span className="uix-radio-button__marker" />

      {label && <span className="uix-radio-button__label">{label}</span>}
    </label>
  );
};
