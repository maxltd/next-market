import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import s from './Temp.module.scss';

// eslint-disable-next-line import/no-unused-modules
export const Temp: FC = () => (
  <CommonBrandLayout isAccountChecked>
    <div className={s.wrapper}>
      <CheckIcon className={s.iconCheck} />

      <Title className={s.text}>Ваш аккаунт проверяется</Title>

      <Text>Наша команда уже изучает ваш бренд. Мы свяжемся с вами, как только закончим.</Text>

      <div className={s.btns}>
        <Button className="uix-x-button-thirdly">Посмотреть каталог</Button>

        <Button className="uix-x-button-secondary">Пройти обучение</Button>
      </div>
    </div>
  </CommonBrandLayout>
);
