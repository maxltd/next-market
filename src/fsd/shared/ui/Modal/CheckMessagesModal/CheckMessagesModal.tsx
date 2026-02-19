import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import Image from 'next/image';
import { FC, MouseEvent, useCallback, useRef } from 'react';

import s from './CheckMessageModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const CheckMessageModal: FC<IProps> = ({ opened, onClose }) => {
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
        <CloseIcon className={s.icon} onClick={onClose} />

        <Title className={s.heading}>Предварительный просмотр сообщения</Title>

        <Text className={s.text}>
          Сообщение будет отправлено на почтовый ящик учетной записи покупателя и в личные
          сообщения.
        </Text>

        <div className={s.dialog}>
          <Image
            className={s.image}
            alt="company-image"
            width={40}
            height={40}
            src="/assets/images/company-crop.png"
          />

          <div className={s.message}>
            <Text>
              Здравствуйте, Уважаемый покупатель, Мы рады, что вы здесь :) Мы просто хотим, чтобы вы
              знали, что у нас есть новая витрина INSPI by MONDEX! Приходите и проверьте :)
            </Text>

            <Text className={s.underline}>Посмотреть витрину</Text>
          </div>
        </div>
      </section>
    </div>
  );
};
