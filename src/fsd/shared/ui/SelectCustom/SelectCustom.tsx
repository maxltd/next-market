import { FC, ReactNode } from 'react';
import clsx from 'clsx';
import { Combobox, useCombobox, InputBase, ScrollArea } from '@mantine/core';

import { ArrowBold } from '@/fsd/shared/assets/icons/ArrowBold';

import classes from './SelectCustomComponent.module.scss';
import s from './SelectCustom.module.scss';

interface IProps {
  className?: string;
  targetElement: {
    className?: string;
    title: string;
    leftIcon?: ReactNode;
    disabled?: boolean;
  };
  children: ReactNode;
}

export const SelectCustom: FC<IProps> = ({
  className,
  targetElement,
  children,
}) => {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  return (
    <div className={className}>
      <Combobox
        classNames={classes}
        store={combobox}
        withinPortal={false}
        onOptionSubmit={() => combobox.closeDropdown()}
      >
        <Combobox.Target>
          <InputBase
            classNames={classes}
            component="button"
            type="button"
            pointer
            rightSection={<ArrowBold />}
            rightSectionPointerEvents="none"
            className={clsx(s.wrapper, targetElement.className)}
            onClick={() => combobox.toggleDropdown()}
            disabled={targetElement.disabled}
          >
            {targetElement.leftIcon && targetElement.leftIcon}

            {targetElement.title}
          </InputBase>
        </Combobox.Target>

        <Combobox.Dropdown>
          <Combobox.Options>
            <ScrollArea.Autosize type="scroll" mah={200}>
              {children}
            </ScrollArea.Autosize>
          </Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>
    </div>
  );
}

export const SelectCustomOption = Combobox.Option;
