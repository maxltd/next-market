import { FC, ReactNode } from 'react';
import { Modal } from '@mantine/core';

import classes from './ModalComponent.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const ModalComponent: FC<IProps> = ({opened, onClose, title, children}) => {
  return (
    <Modal
      classNames={classes}
      opened={opened}
      onClose={onClose}
      title={title}
      centered
    >
      {children}
    </Modal>
  )
}
