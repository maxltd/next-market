import { FC, MouseEvent, useCallback, useEffect, useRef, useState } from 'react';

import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Button } from '@/uix/components/buttons';

import { Checkbox } from '../../Checkbox/Checkbox';
import { Textarea } from '../../Textarea';

import s from './BrandNameErrorModal.module.scss';

interface IProps {
  opened: boolean;
  showcase: IShowcasePublic;
  onClose: () => void;
}

export const BrandNameErrorModal: FC<IProps> = ({ opened, showcase, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  const [isCheckboxCatalogChecked, setIsCheckboxCatalogChecked] = useState(false);
  const [isCheckboxPricesChecked, setIsCheckboxPricesChecked] = useState(false);
  const [isCheckboxInformationChecked, setIsCheckboxInformationChecked] = useState(false);
  const [value, setValue] = useState('');

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (opened) {
      setIsCheckboxCatalogChecked(false);
      setIsCheckboxPricesChecked(false);
      setIsCheckboxInformationChecked(false);
      setValue('');
    }
  }, [opened]);

  return (
    <div
      ref={modalRef}
      onClick={handelModalverlayClick}
      className={`${s.overlay} ${opened ? s.modalVisiable : ''}`}
    >
      <section className={s.container}>
        <CloseIcon className={s.closeIcon} onClick={onClose} />

        <h3 className={s.heading}>Вы заметили проблему с «{showcase.shop_name}»?</h3>

        <p className={s.description}>
          Ваши отзывы помогают нам устранять несоответствия, что улучшает работу всех розничных
          продавцов на торговой площадке. Чтобы сообщить о проблеме с “Гарантией лучшей цены”,
          ознакомьтесь с полными условиями здесь.
        </p>

        <div className={s.column}>
          <div className={s.checkboxWrapper}>
            <Checkbox
              size="sm"
              label="Каталог неполный или устаревший"
              checked={isCheckboxCatalogChecked}
              onChange={() => setIsCheckboxCatalogChecked(!isCheckboxCatalogChecked)}
            />
          </div>

          <div className={s.checkboxWrapper}>
            <Checkbox
              size="sm"
              label="Цены на товары выше ожидаемых и/или наценка неправильная"
              checked={isCheckboxPricesChecked}
              onChange={() => setIsCheckboxPricesChecked(!isCheckboxPricesChecked)}
            />
          </div>

          <div className={s.checkboxWrapper}>
            <Checkbox
              size="sm"
              label="В нем представлено слишком мало информации (например, материалы, размеры и т.д.) о товарах"
              checked={isCheckboxInformationChecked}
              onChange={() => setIsCheckboxInformationChecked(!isCheckboxInformationChecked)}
            />
          </div>
        </div>

        <Textarea
          className={s.textarea}
          placeholder="Расскажите нам подробнее о проблеме, с которой Вы столкнулись"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />

        <Button
          preset={
            isCheckboxCatalogChecked || isCheckboxPricesChecked || isCheckboxInformationChecked
              ? 'thirdly'
              : 'thirdlyDisabled'
          }
          onClick={onClose}
        >
          отправить
        </Button>
      </section>
    </div>
  );
};
