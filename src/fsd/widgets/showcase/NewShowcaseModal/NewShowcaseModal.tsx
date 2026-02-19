import { FC, MouseEvent, useCallback, useRef, useState } from 'react';

import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { useCreateShowcaseMutation } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { TValidationMappedErrors, extractSyntheticErrorFromApi } from '@/fsd/shared/helpers/errors';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './NewShowcaseModal.module.scss';

interface IProps {
  opened?: boolean;
  onClose: (showcase?: IShowcaseOwnedItem) => void;
}

export const NewShowcaseModal: FC<IProps> = ({ opened, onClose }) => {
  const [createShowcase] = useCreateShowcaseMutation();

  const modalRef = useRef<HTMLDivElement | null>(null);

  const [shopName, setShopName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<TValidationMappedErrors>({});

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  const handleCreate = useCallback(async () => {
    try {
      const response = await createShowcase({
        shop_name: shopName,
        description
      }).unwrap();

      if (response.success) {
        setErrors({});

        onClose(response.data);
      }
    } catch (e) {
      const errors = extractSyntheticErrorFromApi(e);

      if (errors) {
        setErrors(errors.details || {});
      } else {
        console.error(e);
      }
    }
  }, [description, shopName, createShowcase, onClose]);

  return (
    <div
      ref={modalRef}
      onClick={handelModalverlayClick}
      className={`${s.overlay} ${opened ? s.modalVisiable : ''}`}
    >
      <section className={s.container}>
        <div className={s.header__wrapper}>
          <Title type="h3">Новая витрина</Title>

          <CloseIcon onClick={() => onClose()} />
        </div>

        <div className={s.inputWrapper}>
          <Input
            className={s.input}
            label="Название "
            placeholder="Введите название для вашей витрины"
            value={shopName}
            error={errors.shop_name}
            errorText
            onChange={setShopName}
          />
        </div>

        <div className={s.inputWrapper}>
          <Input
            className={s.input}
            type="textarea"
            label="Описание (мин: 500 - макс: 2500)"
            value={description}
            error={errors.description}
            errorText
            onChange={setDescription}
          />
        </div>

        <p className={s.text}>
          Дайте продавцам возможность ознакомиться с историей вашего бренда, создателями или любой
          другой соответствующей информацией, которой вы хотели бы поделиться с потенциальными
          покупателями.
        </p>

        <div className={s.btn__wrapper}>
          <Button className="uix-x-button-secondary" onClick={() => onClose()}>
            ОТМЕНА
          </Button>

          <Button className="uix-x-button-thirdly" onClick={handleCreate}>
            СОЗДАТЬ
          </Button>
        </div>
      </section>
    </div>
  );
};
