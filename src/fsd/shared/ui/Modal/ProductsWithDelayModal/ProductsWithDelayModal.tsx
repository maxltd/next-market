import Image from 'next/image';
import { FC, MouseEvent, useCallback, useRef } from 'react';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { Checkbox } from '../../Checkbox/Checkbox';

import s from './ProductsWithDelayModal.module.scss';

interface IProps {
  opened?: boolean;
  onClose: () => void;
}

export const ProductsWithDelayModal: FC<IProps> = ({ opened, onClose }) => {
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
        <Title className={s.heading}>Выберите продукты с задержкой</Title>

        <CloseIcon className={s.icon} onClick={onClose} />

        <div className={s.flex}>
          <Text>Укажите предполагаемую дату отгрузки</Text>

          <div className={s.inputWrapper}>
            <input type="date" className={s.input} placeholder="дд.мм.гг" />
          </div>
        </div>

        <div className={s.head}>
          <Checkbox size="sm" />

          <Text>Укажите затронутые продукты</Text>
        </div>

        <div className={s.content}>
          <Checkbox size="sm" />

          <div className={s.box}>
            <Image
              className={s.image}
              src={'/assets/images/example-cetagory.png'}
              alt="category-image"
              width={40}
              height={40}
            />

            <div>
              <Text>Духи №16 - Шафран и Амбра </Text>

              <Text style="p7">Духи №16 - Шафран и Амбра </Text>
            </div>
          </div>
        </div>

        <div className={s.pagination}>
          <div className={s.pages}>
            <ChevronLeftIcon className={s.icon1} />

            <p className={s.active}>1</p>

            <ChevronLeftIcon className={s.icon2} />
          </div>
        </div>

        <div className={s.buttons}>
          <Button className="uix-x-button-cancel" onClick={onClose}>
            отмена
          </Button>

          <Button className="uix-x-button-thirdly">Сохранить</Button>
        </div>
      </section>
    </div>
  );
};
