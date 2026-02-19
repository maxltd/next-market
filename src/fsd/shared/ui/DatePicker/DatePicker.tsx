import { FC } from 'react';
import clsx from 'clsx';
import { DatesProvider, DateInput, DateValue } from '@mantine/dates';

import { CalendarFiledIcon } from '@/fsd/shared/assets/icons/CalendarFiledIcon';

import 'dayjs/locale/ru';
import '@mantine/dates/styles.css';

import classes from './DatePickerComponent.module.scss';
import s from './DatePicker.module.scss';

interface IProps {
  className?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  withAsterisk?: boolean;
  error?: string;
  value?: DateValue;
  onChange?: (value: DateValue) => void;
  minDate?: Date;
}

const DATE_LOCALE = 'ru'

export const DatePicker: FC<IProps> = ({
  className,
  label,
  placeholder,
  disabled,
  withAsterisk,
  error,
  value,
  onChange,
  minDate = new Date(),
}) => {
  return (
    <div className={clsx(s.wrapper, className)}>
      <DatesProvider settings={{ locale: DATE_LOCALE }}>
        <DateInput
          classNames={classes}
          valueFormat="DD.MM.YYYY"
          value={value}
          onChange={onChange}
          label={label}
          placeholder={placeholder}
          disabled={disabled}
          withAsterisk={withAsterisk}
          error={error}
          size="lg"
          radius="0"
          rightSection={<CalendarFiledIcon width={20} height={20} />}
          minDate={minDate}
          clearable
        />
      </DatesProvider>
    </div>
  );
};

export type { DateValue };
