import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';

import s from './Steps.module.scss';

interface IProps {
  step: number | 1 | 2 | 3;
  textOne?: string;
  textTwo?: string;
  textThree?: string;
  changeStep?: (step: 1 | 2 | 3) => void;
}

export const Steps: FC<IProps> = ({ step, textOne, textTwo, textThree, changeStep }) => (
  <div className={s.steps}>
    {step === 1 && (
      <>
        <div className={`${s.step} ${s.stepActive}`} onClick={() => changeStep && changeStep(1)}>
          <span className={s.spanActive}>1</span>

          {textOne || 'Выберите витрину'}
        </div>

        <div className={s.step} onClick={() => changeStep && changeStep(2)}>
          <span>2</span>

          {textTwo || 'Напишите сообщение'}
        </div>

        <div className={s.step} onClick={() => changeStep && changeStep(3)}>
          <span>3</span>

          {textThree || 'Успех'}
        </div>
      </>
    )}

    {step === 2 && (
      <>
        <div
          className={`${s.step} ${s.stepActivePrev}`}
          onClick={() => changeStep && changeStep(1)}
        >
          <span className={s.spanActivePrev}>
            <CheckIcon />
          </span>

          {textOne || 'Выберите витрину'}
        </div>

        <div className={`${s.step} ${s.stepActive}`} onClick={() => changeStep && changeStep(2)}>
          <span className={s.spanActive}>2</span>

          {textTwo || 'Напишите сообщение'}
        </div>

        <div className={s.step} onClick={() => changeStep && changeStep(3)}>
          <span>3</span>

          {textThree || 'Успех'}
        </div>
      </>
    )}

    {step === 3 && (
      <>
        <div
          className={`${s.step} ${s.stepActivePrev}`}
          onClick={() => changeStep && changeStep(1)}
        >
          <span className={s.spanActivePrev}>
            <CheckIcon />
          </span>

          {textOne || 'Выберите витрину'}
        </div>

        <div
          className={`${s.step} ${s.stepActivePrev}`}
          onClick={() => changeStep && changeStep(2)}
        >
          <span className={s.spanActivePrev}>
            <CheckIcon />
          </span>

          {textTwo || 'Напишите сообщение'}
        </div>

        <div className={`${s.step} ${s.stepActive}`} onClick={() => changeStep && changeStep(3)}>
          <span className={s.spanActive}>3</span>

          {textThree || 'Успех'}
        </div>
      </>
    )}
  </div>
);
