import { Collapse } from '@mantine/core';
import clsx from 'clsx';
import { FC } from 'react';

import { SwitchThin } from '@/fsd/shared/ui/SwitchThin';
import { AddressForm } from '../AddressForm';

import s from './AddressItem.module.scss';

interface IProps {
  className?: string;
  title: string;
  opened: boolean;
  toggleExpand?: () => void;
  formName: string;
}

export const AddressItem: FC<IProps> = ({ className, title, opened, toggleExpand, formName }) => {
  return (
    <div className={clsx(s.wrapper, className)}>
      <div className={s.header}>
        <p>{title}</p>

        {toggleExpand && <SwitchThin onChange={toggleExpand} disabled />}
      </div>

      <Collapse in={opened}>
        <AddressForm className={s.form} formName={formName} />
      </Collapse>
    </div>
  );
};
