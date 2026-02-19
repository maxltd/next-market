import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './DeclineOrderModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeclineOrderModal: FC<IProps> = ({ opened, onClose, onConfirm }) => {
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
        <div className={s.content}>
          <Title type="h3Secondary">Отменить заказ</Title>

          <Text className={s.text}>
            Вы уверены, что хотите отменить заказ? Это действие не может быть отмененно
          </Text>

          <div className={s.btns}>
            <Button className="uix-x-button-primary-solid" onClick={onConfirm}>
              Да, отменить
            </Button>

            <Button className="uix-x-button-thirdly" onClick={onClose}>
              нет
            </Button>
          </div>

          <CloseIcon onClick={onClose} className={s.icon} />
        </div>
      </section>
    </div>
  );
};
