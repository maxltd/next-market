import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { RegistrationModal } from '@/fsd/pages/home/HomeGuestsDarkPage/modal/RegistrationModal';
import { Input } from '@/fsd/shared/ui/Input';
import { Button } from '@/uix/components/buttons';

import s from './RegistrationForm.module.scss';

interface IProps {
  formFieldClassName: string;
  classNameForm?: string;
}

export const RegistrationForm: FC<IProps> = ({ formFieldClassName, classNameForm }) => {
  const [opened, setOpened] = useState<boolean>(false);
  const [initialEmailValues, setInitialEmailValues] = useState<string | null>();

  return (
    <>
      <div className={`${s.form} ${classNameForm || ''}`}>
        <Input
          value={initialEmailValues}
          onChange={setInitialEmailValues}
          type="text"
          placeholder="mail@example.ru"
          className={s.input}
          formFieldClassName={formFieldClassName}
        />

        <Button onClick={() => setOpened(true)} preset="thirdly">
          Начать
        </Button>
      </div>

      <RegistrationModal
        userType={EUserType.brand}
        opened={opened}
        onClose={() => setOpened(false)}
        initialEmailValues={initialEmailValues}
      />
    </>
  );
};
