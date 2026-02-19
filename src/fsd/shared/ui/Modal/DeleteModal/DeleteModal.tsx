import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './DeleteModal.module.scss';

interface IProps {
  opened: boolean;
  heading?: string;
  description?: string;
  onDelete?: () => void;
  onClose: () => void;
}

export const DeleteModal: FC<IProps> = ({ opened, onClose, onDelete, heading, description }) => {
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
          <Title type="h3">{heading || 'Удалить товар'}</Title>

          <CloseIcon onClick={onClose} />
        </div>

        <p className={s.text}>
          {description ||
            'Вы уверены что хотите удалить этот элемент? Это действие нельзя будет отменить'}
        </p>

        <div className={s.form}>
          <Button preset="secondary" onClick={onClose}>
            ОТМЕНА
          </Button>

          <Button className="uix-x-button-primary uix-x-button-cancel" onClick={onDelete}>
            УДАЛИТЬ
          </Button>
        </div>
      </section>
    </div>
  );
};
