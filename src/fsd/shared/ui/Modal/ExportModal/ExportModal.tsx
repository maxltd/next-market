import { FC, MouseEvent, useCallback, useRef } from 'react';

import { exportModaloptions } from '@/fsd/__mocks__/exportModaloptions';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import s from './ExportModal.module.scss';

interface IProps {
  opened?: boolean;
  onClose: () => void;
}

export const ExportModal: FC<IProps> = ({ opened, onClose }) => {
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
        <div className={s.header__wrapper}>
          <Title type="h3">Создать новый экспорт</Title>

          <CloseIcon onClick={onClose} />
        </div>

        <label className={s.label}>Что бы вы хотели экспортировать?</label>

        <DropdownSimple options={exportModaloptions} preset="default" />

        <div className={s.btn__wrapper}>
          <Button preset="primarySolid" onClick={onClose}>
            ОТМЕНА
          </Button>

          <Button preset="thirdly">ЭКПОРТИРОВАТЬ</Button>
        </div>
      </section>
    </div>
  );
};
