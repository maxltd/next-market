import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { Input } from '../../Input';

import s from './CustomerGroupModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const CustomerGroupModal: FC<IProps> = ({ opened, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  return (
    <div
      ref={modalRef}
      onClick={handelModalverlayClick}
      className={`${s.overlay} ${opened ? s.modalVisiable : ''}`}
    >
      <section className={s.container}>
        <div className={s.header}>
          <Title type="h3">Создайте новую группу клиентов</Title>

          <CloseIcon onClick={onClose} />
        </div>

        <Input
          classNameLabel={s.label}
          className={s.input}
          placeholder="Постоянные клиенты"
          label="Название группы"
        />

        <div className={s.form}>
          <Button className="uix-x-button-secondary" onClick={onClose}>
            отмена
          </Button>

          <Button className="uix-x-button-thirdly">Создать</Button>
        </div>
      </section>
    </div>
  );
};
