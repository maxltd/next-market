import Image from 'next/image';
import { FC, MouseEvent, useCallback, useRef, useState } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { MinusIcon } from '../OrderDetailsModal/icons/MinusIcon';
import { PlusIcon } from '../OrderDetailsModal/icons/PlusIcon';

import s from './FastBuyModal.module.scss';

interface IProps {
  opened?: boolean;
  onClose: () => void;
}

export const FastBuyModal: FC<IProps> = ({ opened, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [count, setCount] = useState(0);

  const handleClickPlus = () => {
    setCount((prev) => prev + 1);
  };

  const handleClickMinus = () => {
    if (count !== 0) {
      setCount((prev) => prev - 1);
    }
  };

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
      onClick={handelModalverlayClick}
      ref={modalRef}
      className={`${s.overlay} ${opened ? s.modalVisible : ''}`}
    >
      <section className={s.container}>
        <CloseIcon onClick={onClose} />

        <div className={s.columns}>
          <div className={s.item}>
            <Image
              alt="item"
              width={95}
              height={95}
              src={'/assets/images/FastBuyModal/bank-of-jair.png'}
            />

            <div className={s.subchildren}>
              <div onClick={handleClickMinus}>
                <MinusIcon />
              </div>

              <Text>{count}</Text>

              <div onClick={handleClickPlus}>
                <PlusIcon />
              </div>
            </div>
          </div>

          <div className={s.column}>
            <Title type="h4">Тавролин торото</Title>

            <div className={s.prices}>
              <Text style="p5">1X</Text>

              <Title type="h6">2,37 руб</Title>

              <Text style="p5" className={s.previousPrice}>
                2,37 руб
              </Text>
            </div>

            <Text style="p5" className={s.title}>
              Купи 12, получи скидку 8%
            </Text>

            <Text style="p5">Рекомендуемая производителем розничная цена: 3,75 RUB</Text>

            <Button className="uix-x-button-secondary green-background">ДОБАВИТЬ В КОРЗИНУ</Button>
          </div>
        </div>
      </section>
    </div>
  );
};
