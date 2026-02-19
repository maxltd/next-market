import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { Button } from '@/uix/components/buttons';

import { Checkbox } from '../../Checkbox/Checkbox';
import { Sort } from '../../Filters/Sort';

import s from './ForAddingСlientsModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const ForAddingСlientsModal: FC<IProps> = ({ opened, onClose }) => {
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
          <Title type="h3">Добавить клиентов в Москва</Title>

          <CloseIcon onClick={onClose} />
        </div>

        <div className={s.searchWrapper}>
          <InputSearch placeholder="Поиск клиентов" className={s.input} />

          <Sort className={s.sort} items={[]} title="Сортировать по" />
        </div>

        <div className={s.table}>
          <div className={s.headerTable}>
            <Checkbox size="sm" />

            <h5 className={s.client}>Покупатель</h5>

            <h5>Расположение</h5>
          </div>

          <div className={s.item}>
            <Checkbox size="sm" />

            <div className={s.client}>
              <h5>Клиент</h5>

              <p className={s.email}>ceo@themomo.ru</p>
            </div>

            <p className={s.location}>г. Москва, DE</p>
          </div>

          <div className={s.item}>
            <Checkbox size="sm" />

            <div className={s.client}>
              <h5>Клиент</h5>

              <p className={s.email}>ceo@themomo.ru</p>
            </div>

            <p className={s.location}>г. Москва, DE</p>
          </div>

          <div className={s.form}>
            <Button className="uix-x-button-secondary" onClick={onClose}>
              отмена
            </Button>

            <Button className="uix-x-button-thirdly">добавить</Button>
          </div>
        </div>
      </section>
    </div>
  );
};
