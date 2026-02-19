import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { Textarea } from '../../Textarea';

import s from './ResponseModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const ResponseModal: FC<IProps> = ({ opened, onClose }) => {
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
      className={`${s.overlay} ${opened ? s.modalVisible : ''}`}
      onClick={handelModalverlayClick}
      ref={modalRef}
    >
      <section className={s.modal}>
        <div className={s.wrapper}>
          <Title className={s.header} type="h3">
            Ответить
          </Title>

          <CloseIcon onClick={onClose} className={s.icon} />
        </div>

        <p className={s.name}>Варнава</p>

        <p className={s.text}>
          Текст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст
          отзыва
        </p>

        <Textarea label="Ваш ответ (мин: 500 - макс: 2500)" className={s.textarea} />

        <div className={s.buttons}>
          <Button className="uix-x-button-secondary" onClick={onClose}>
            ОТМЕНА
          </Button>

          <Button className="uix-x-button-thirdly">ОТПРАВИТЬ</Button>
        </div>
      </section>
    </div>
  );
};
