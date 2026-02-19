import {
  Input as InputUI,
  SegmentedControlItem,
  SegmentedControl as SegmentedControlUI
} from '@mantine/core';
import { GetInputPropsReturnType } from '@mantine/form/lib/types';
import clsx from 'clsx';
import { FC, ReactNode } from 'react';

import classesInputWrapper from './InputWrapperComponent.module.scss';
import s from './SegmentedControl.module.scss';
import classesSegmentedControl from './SegmentedControlComponent.module.scss';

interface IProps {
  className?: string;
  data: SegmentedControlItem[];
  label?: ReactNode;
  description?: ReactNode;
  error?: string;
  withAsterisk?: boolean;
  disabled?: boolean;
  formProps?: GetInputPropsReturnType;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string | null) => void;
}

export const SegmentedControl: FC<IProps> = ({
  className,
  data,
  label,
  description,
  error,
  withAsterisk,
  disabled,
  formProps,
  defaultValue,
  value,
  onChange
}) => {
  return (
    <InputUI.Wrapper
      className={clsx(s.wrapper, className)}
      classNames={classesInputWrapper}
      label={label}
      error={error || formProps?.error}
      description={description}
      withAsterisk={withAsterisk}
      inputWrapperOrder={['label', 'input', 'description', 'error']}
    >
      <SegmentedControlUI
        classNames={classesSegmentedControl}
        data={data}
        disabled={disabled}
        defaultValue={defaultValue}
        value={value || formProps?.value}
        onChange={onChange || formProps?.onChange}
      />
    </InputUI.Wrapper>
  );
};
