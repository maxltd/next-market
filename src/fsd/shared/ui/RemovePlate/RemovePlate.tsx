import { FC } from 'react';
import clsx from 'clsx';

import { HelpSquareFilledIcon } from '@/fsd/shared/assets/icons/HelpSquareFilledIcon';
import { Button } from '@/uix/components/buttons';

import s from './RemovePlate.module.scss';

interface IProps {
  className?: string;
  opened: boolean;
  name: string;
  onAgree: () => void;
  onDisagree: () => void;
}

export const RemovePlate: FC<IProps> = ({
  className,
  opened,
  name,
  onAgree,
  onDisagree
}) => (
  <div className={clsx(s.wrapper, opened && s.opened, className)}>
    <div className={s.info}>
      <HelpSquareFilledIcon width={20} height={20} />

      <p>Вы точно хотите удалить все товары {name} из корзины?</p>
    </div>

    <div className={s.buttons}>
      <Button preset="secondary" className={s.button} onClick={onAgree}>Да</Button>

      <Button preset="secondary" className={s.button} onClick={onDisagree}>Нет</Button>
    </div>
  </div>
);
