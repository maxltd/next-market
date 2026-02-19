import { FC, MouseEvent, useCallback, useEffect, useRef, useState } from 'react';

import { IProductVariantPayloadItem } from '@/fsd/entities/products/model/types';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Button } from '@/uix/components/buttons';

import s from './AddProductVariantsModal.module.scss';

interface IProps {
  variant: IProductVariantPayloadItem | null;
  onClose: () => void;
  onSave: (value: {
    weight: number | null;
    length: number | null;
    width: number | null;
    height: number | null;
    diameter: number | null;
    volume: number | null;
  }) => void;
}

export const AddProductVariantsModal: FC<IProps> = ({ variant, onClose, onSave }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  const [weight, setWeight] = useState<number | null>(null);
  const [length, setLength] = useState<number | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [diameter, setDiameter] = useState<number | null>(null);
  const [volume, setVolume] = useState<number | null>(null);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (variant) {
      setWeight(variant.weight);
      setLength(variant.length);
      setWidth(variant.width);
      setHeight(variant.height);
      setDiameter(variant.diameter);
      setVolume(variant.volume);
    }
  }, [variant]);

  return (
    <div
      ref={modalRef}
      onClick={handelModalverlayClick}
      className={`${s.overlay} ${variant ? s.modalVisiable : ''}`}
    >
      <section className={s.container}>
        <div className={s.header}>
          <h3>Название варианта товара</h3>

          <CloseIcon onClick={onClose} />
        </div>

        <div className={s.form}>
          <div className={s.row}>
            <div className={s.inputWrapper}>
              <p className={s.heading}>Масса</p>

              <input
                type="number"
                className={s.input}
                placeholder="0"
                value={`${weight ?? ''}`}
                onChange={(e) => {
                  const parsedValue = parseFloat(e.target.value);

                  setWeight(isNaN(parsedValue) ? null : parsedValue);
                }}
                onWheel={(e) => {
                  (e.target as HTMLInputElement).blur();
                }}
              />

              <div className={s.insideText}>грамм</div>

              <p className={s.subtext}>Масса в граммах</p>
            </div>

            <div className={s.inputWrapper}>
              <p className={s.heading}>Длина</p>

              <input
                type="number"
                className={s.input}
                placeholder="0"
                value={`${length ?? ''}`}
                onChange={(e) => {
                  const parsedValue = parseFloat(e.target.value);

                  setLength(isNaN(parsedValue) ? null : parsedValue);
                }}
                onWheel={(e) => {
                  (e.target as HTMLInputElement).blur();
                }}
              />

              <div className={s.insideText}>см.</div>

              <p className={s.subtext}>Длина в сантиметрах</p>
            </div>

            <div className={s.inputWrapper}>
              <p className={s.heading}>Ширина</p>

              <input
                type="number"
                className={s.input}
                placeholder="0"
                value={`${width ?? ''}`}
                onChange={(e) => {
                  const parsedValue = parseFloat(e.target.value);

                  setWidth(isNaN(parsedValue) ? null : parsedValue);
                }}
                onWheel={(e) => {
                  (e.target as HTMLInputElement).blur();
                }}
              />

              <div className={s.insideText}>см.</div>

              <p className={s.subtext}>Ширина в сантиметрах</p>
            </div>

            <div className={s.inputWrapper}>
              <p className={s.heading}>Высота</p>

              <input
                type="number"
                className={s.input}
                placeholder="0"
                value={`${height ?? ''}`}
                onChange={(e) => {
                  const parsedValue = parseFloat(e.target.value);

                  setHeight(isNaN(parsedValue) ? null : parsedValue);
                }}
                onWheel={(e) => {
                  (e.target as HTMLInputElement).blur();
                }}
              />

              <div className={s.insideText}>см.</div>

              <p className={s.subtext}>Высота в сантиметрах</p>
            </div>

            <div className={s.inputWrapper}>
              <p className={s.heading}>Диаметр</p>

              <input
                type="number"
                className={s.input}
                placeholder="0"
                value={`${diameter ?? ''}`}
                onChange={(e) => {
                  const parsedValue = parseFloat(e.target.value);

                  setDiameter(isNaN(parsedValue) ? null : parsedValue);
                }}
                onWheel={(e) => {
                  (e.target as HTMLInputElement).blur();
                }}
              />

              <div className={s.insideText}>см.</div>

              <p className={s.subtext}>Диаметр в сантиметрах</p>
            </div>

            <div className={s.inputWrapper}>
              <p className={s.heading}>Объем</p>

              <input
                type="number"
                className={s.input}
                placeholder="0"
                value={`${volume ?? ''}`}
                onChange={(e) => {
                  const parsedValue = parseFloat(e.target.value);

                  setVolume(isNaN(parsedValue) ? null : parsedValue);
                }}
                onWheel={(e) => {
                  (e.target as HTMLInputElement).blur();
                }}
              />

              <div className={s.insideText}>л.</div>

              <p className={s.subtext}>Объем в литрах</p>
            </div>
          </div>

          <div className={s.btns}>
            <Button preset="primarySolid" type="button" onClick={onClose}>
              отмена
            </Button>

            <Button
              preset="thirdly"
              type="submit"
              onClick={() => {
                onSave({ weight, length, width, height, diameter, volume });
              }}
            >
              Сохранить
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
