import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import s from './BrandOrdersEditModal.module.scss';

interface IProps {
  opened?: boolean;
  onClose: () => void;
}

export const BrandOrdersEditModal: FC<IProps> = ({ opened, onClose }) => {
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
        <Title className={s.heading}>Порядок обновления</Title>

        <CloseIcon onClick={onClose} className={s.icon} />

        <Text style="p6" className={s.text}>
          Мы собираемся уведомить продавца об изменениях в его заказе. Мы автоматически вернем
          деньги продавцу в течении следующих двух недель.
        </Text>

        <Text style="p6" className={s.lastText}>
          Напишите продавцу записку, объясняющую, почему вы обновили его заказ.
        </Text>

        <SmartTextField
          className={s.textarea}
          type="textarea"
          preset="textarea"
          placeholder=" Объясните продавцу почему вы обновили его заказ. "
        />

        <div className={s.btns}>
          <Button className="uix-x-button-secondary " onClick={onClose}>
            Отмена
          </Button>

          <Button className="uix-x-button-thirdly">Обновить</Button>
        </div>
      </section>
    </div>
  );
};
