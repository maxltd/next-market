import { FC } from 'react';

// eslint-disable-next-line import/no-unused-modules
export type TAlertSimpleProps = {
  text?: string;
  className?: string;
  preset?: string;
  type?: 'error';
};

export const presetsAlertSimple: Record<string, Partial<TAlertSimpleProps>> = {};

export const AlertSimple: FC<TAlertSimpleProps> = (props) => {
  const preset = (props.preset ? presetsAlertSimple[props.preset] : null) || {};
  const type = props.type || preset.type || 'error';

  return (
    <div
      className={
        `uix-alert-simple uix--type-${type}` +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
    >
      {props.text || preset.text}
    </div>
  );
};
