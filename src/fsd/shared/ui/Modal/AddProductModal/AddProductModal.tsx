import Image from 'next/image';
import { FC, MouseEvent, useCallback, useRef } from 'react';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { SelectorIcon } from '@/fsd/shared/assets/icons/SelectorIcon';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { Button } from '@/uix/components/buttons';

import { Checkbox } from '../../Checkbox/Checkbox';

import s from './AddProductModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const AddProductModal: FC<IProps> = ({ opened, onClose }) => {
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
        <CloseIcon className={s.closeIcon} onClick={onClose} />

        <h3 className={s.titleMain}>Добавить товары</h3>

        <div className={s.heading}>
          <InputSearch placeholder="Поиск товаров" />

          <Button className="uix-x-button-secondary uix-x-button-size-m">
            Недавние
            <SelectorIcon />
          </Button>
        </div>

        <table className={s.table}>
          <thead>
            <tr>
              <th>
                <Checkbox size="sm" />

                <p className={s.text}>Название</p>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className={s.boxFlex}>
                <Checkbox size="sm" />

                <div className={s.flex}>
                  <Image
                    src="/assets/images/example-cetagory.png"
                    alt="category-image"
                    width={40}
                    height={40}
                  />

                  <div>
                    <p className={s.title}>Духи №16 - Шафран и Амбра </p>

                    <p className={s.subtitle}>Духи №16 - Шафран и Амбра </p>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className={s.paginationWrapper}>
          <div className={s.pagination}>
            <ChevronLeftIcon />

            <p>1</p>

            <ChevronLeftIcon className={s.right} />
          </div>
        </div>

        <div className={s.btns}>
          <Button className="uix-x-button-secondary" onClick={onClose}>
            ОТМЕНА
          </Button>

          <Button className="uix-x-button-thirdly">ДОБАВИТЬ</Button>
        </div>
      </section>
    </div>
  );
};
