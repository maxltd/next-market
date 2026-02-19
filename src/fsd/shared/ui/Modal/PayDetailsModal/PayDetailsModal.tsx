import { FC, MouseEvent, useCallback, useRef } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { Input } from '../../Input';

import s from './PayDetailsModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const PayDetailsModal: FC<IProps> = ({ opened, onClose }) => {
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
          <Title type="h3">Название по умолчанию</Title>

          <CloseIcon onClick={onClose} />
        </div>

        <div className={s.table}>
          <Input classNameLabel={s.label} label="Штрих-код/EAN" className={s.mainInput} />

          <Text className={s.mainText}>EAN, ISBN, UPC, GTIN и т.д.</Text>

          <div className={s.input__wrapper}>
            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                optionalValue="грамм"
                rightValidation
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Масса"
                placeholder="0"
              />

              <Text className={s.description}>Длина в граммах</Text>
            </div>

            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="см."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Длина"
                placeholder="0"
              />

              <Text className={s.description}>Длина в сантиметрах</Text>
            </div>
          </div>

          <div className={s.input__wrapper}>
            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="см."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Ширина"
                placeholder="0"
              />

              <Text className={s.description}>Ширина в сантиметрах</Text>
            </div>

            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="см."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Высота"
                placeholder="0"
              />

              <Text className={s.description}>Высота в сантиметрах</Text>
            </div>
          </div>

          <div className={s.input__wrapper}>
            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="см."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Диаметр"
                placeholder="0"
              />

              <Text className={s.description}>Диаметр в сантиметрах</Text>
            </div>

            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="л."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Объем"
                placeholder="0"
              />

              <Text className={s.description}>Объем в литрах</Text>
            </div>
          </div>

          <div className={s.input__wrapper}>
            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="руб."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Цена за единицу товара"
                placeholder="0"
              />

              <Text className={s.description}>Объем в литрах</Text>
            </div>

            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="руб."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Рекомендуемая производителем розничная цена"
                placeholder="0"
              />

              <Text className={s.description}>Объем в литрах</Text>
            </div>
          </div>

          <div className={s.input__wrapper}>
            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="Артикул"
                placeholder="327255791981"
              />
            </div>

            <div className={s.input__content}>
              <Input
                classNameLabel={s.label}
                rightValidation
                optionalValue="ед."
                classNameOptionalValue={s.input_optionalValue}
                className={s.input}
                label="На складе"
                placeholder="0"
              />
            </div>
          </div>

          <div className={s.btns}>
            <Button className="uix-x-button-secondary" onClick={onClose}>
              ОТМЕНА
            </Button>

            <Button className="uix-x-button-thirdly">СОХРАНИТЬ</Button>
          </div>
        </div>
      </section>
    </div>
  );
};
