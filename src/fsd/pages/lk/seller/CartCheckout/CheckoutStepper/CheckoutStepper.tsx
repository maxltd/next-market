import { Stepper as StepperUI } from '@mantine/core';
import clsx from 'clsx';
import { FC, ReactNode } from 'react';

import { CheckIconFilled } from '@/fsd/shared/assets/icons/CheckIconFilled';

import s from './CheckoutStepper.module.scss';
import classes from './StepperComponent.module.scss';

interface IProps {
  className?: string;
  commonSection: ReactNode;
  addressSection: ReactNode;
  paymentSection: ReactNode;
  completedStep: ReactNode;
  activeStep: number;
}

export const CheckoutStepper: FC<IProps> = ({
  className,
  commonSection,
  addressSection,
  paymentSection,
  completedStep,
  activeStep
}) => {
  const isFinished = activeStep !== 4;

  return (
    <div className={clsx(s.wrapper, className)}>
      <StepperUI
        active={activeStep}
        allowNextStepsSelect={false}
        completedIcon={<CheckIconFilled />}
        classNames={classes}
        iconSize={64}
      >
        <StepperUI.Step label="Корзина" allowStepSelect={false} />

        <StepperUI.Step label="Адрес" allowStepSelect={isFinished}>
          <div className={s.stepsWrapper}>
            <div className={s.column}>{addressSection}</div>

            <div className={s.column}>{commonSection}</div>
          </div>
        </StepperUI.Step>

        <StepperUI.Step label="Платеж" allowStepSelect={isFinished}>
          <div className={s.stepsWrapper}>
            <div className={s.column}>{paymentSection}</div>

            <div className={s.column}>{commonSection}</div>
          </div>
        </StepperUI.Step>

        <StepperUI.Step label="Готово" allowStepSelect={isFinished} />

        <StepperUI.Completed>
          <div className={s.completedStep}>{completedStep}</div>
        </StepperUI.Completed>
      </StepperUI>
    </div>
  );
};
