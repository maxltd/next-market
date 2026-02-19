import { FC } from 'react';

import { CircleArrowRightIcon } from '@/fsd/shared/assets/icons/CircleArrowRightIcon';

import s from './Steps.module.scss';

interface IProps {
  currentStep: 1 | 2;
}

export const Steps: FC<IProps> = ({ currentStep = 1 }) => {
  return (
    <div className={s.steps}>
      {currentStep === 1 ? (
        <>
          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ подтвержден</p>

              <p className={s.subtext}>Заказ подтвержден Данилом Кочневым</p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ получен</p>

              <p className={s.subtext}>ООО «Монорус» уведомлено о данном заказе</p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ создан</p>

              <p className={s.subtext}>заказ создан ООО «Франжелико» </p>
            </div>
          </div>
        </>
      ) : null}

      {currentStep === 2 ? (
        <>
          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Посылка отправлена</p>

              <p className={s.subtext}>Эта посылка отмечена как отправленная</p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ собран</p>

              <p className={s.subtext}>Все товары практически готовы к отправке</p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Отгрузка создана</p>

              <p className={s.subtext}>ООО «Монорус» создана новая отгрузка </p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ подтвержден</p>

              <p className={s.subtext}>Заказ подтвержден Данилом Кочневым </p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapper}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ получен</p>

              <p className={s.subtext}>ООО «Монорус» уведомлено о данном заказе</p>
            </div>
          </div>

          <div className={s.step}>
            <div className={s.svgWrapperNoLine}>
              <CircleArrowRightIcon className={s.stepIconCircle} />
            </div>

            <div>
              <p className={s.head}>Заказ создан</p>

              <p className={s.subtext}>заказ создан ООО «Франжелико» </p>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};
