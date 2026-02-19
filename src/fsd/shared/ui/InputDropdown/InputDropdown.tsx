import { FC, ReactNode, useState } from 'react';
import clsx from 'clsx';
import { Popover } from '@mantine/core';

import { ArrowBold } from '@/fsd/shared/assets/icons/ArrowBold';

import s from './InputDropdown.module.scss';

interface IProps {
  className?: string;
  title: string;
  dropdownChildren: ReactNode;
}

export const InputDropdown: FC<IProps> = ({className, title, dropdownChildren}) => {
  const [opened, setOpened] = useState(false);

  return (
    <Popover opened={opened} onChange={setOpened}>
      <Popover.Target>
        <div
          className={clsx(s.wrapper, className)}
          onClick={() => setOpened((o) => !o)}
        >
          {title}

          <ArrowBold className={clsx(s.svg, opened && s.svgOpened)} />
        </div>
      </Popover.Target>

      <Popover.Dropdown className={s.childrenDropdown}>
        {dropdownChildren}
      </Popover.Dropdown>
    </Popover>
  );
};
