import { FC, MouseEvent, useCallback, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { IUseFormProps, useForm } from '@/uix/forms';

import { usePasswordRememberMutation } from '@/fsd/entities/auth/store/auth.api';
import s from './PasswordRecoveryModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

const formConfig: IUseFormProps = {
  defaultValues: {
    email: null
  }
};

export const PasswordRecoveryModal: FC<IProps> = ({ opened, onClose }) => {
  const { controllers, resetErrors, setApiErrors } = useForm(formConfig);
  const [passwordRemember] = usePasswordRememberMutation();

  const [saving, setSaving] = useState(false);

  const modalRef = useRef<HTMLDivElement | null>(null);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  const handlePasswordRemember = useCallback(async () => {
    setSaving(true);

    try {
      const response = await passwordRemember({
        email: controllers.email.value as string
      }).unwrap();

      if (response.success) {
        resetErrors();

        controllers.email.onChange('');

        toast.success('Письмо с новым паролем отправлено на почту');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }

    setSaving(false);
  }, [controllers, passwordRemember, resetErrors, setApiErrors]);

  return (
    <div
      className={`${s.overlay} ${opened ? s.modalVisible : ''}`}
      onClick={handelModalverlayClick}
      ref={modalRef}
    >
      <section className={s.modal}>
        <div className={s.header}>
          <Title type="h3" className={s.title}>
            Восстановление пароля
          </Title>

          <CloseIcon onClick={onClose} />
        </div>

        <Text style="p3" className={s.description}>
          Вы забыли свой пароль? Не беспокойтесь, мы отправим вам по электронной почте ссылку для
          создания нового пароля
        </Text>

        <SmartTextField
          label="Эл. почта"
          placeholder="Ваш email"
          preset="input"
          controller={controllers.email}
        />

        <Button
          className="uix-x-button-thirdly special"
          disabled={saving}
          onClick={handlePasswordRemember}
        >
          Восстановить
        </Button>

        <div className={s.footer}>
          <Text>Вспомнили пароль ?</Text>

          <span className={s.link} onClick={onClose}>
            <Text>Войти</Text>
          </span>
        </div>
      </section>
    </div>
  );
};
