import { FC } from 'react';

import { CheckIconSuccess } from '@/fsd/shared/assets/icons/CheckIconSuccess';
import { Button } from '@/uix/components/buttons';

import s from './CompletedStep.module.scss';

export const CompletedStep: FC = () => {
  return (
    <div className={s.wrapper}>
      <CheckIconSuccess />

      <h3 className={s.title}>Все сделано!</h3>

      <p className={s.description}>
        <span>Обратите внимание:</span> мы начнем обрабатывать заказ, только после подтверждения
        получения оплаты.
      </p>

      <p className={s.description}>Обработка вашего платежа может занять до 3 рабочих дней.</p>

      <Button className={s.button} preset="thirdlyLink" href="/fashion">
        Прейти В каталог
      </Button>
    </div>
  );
};
