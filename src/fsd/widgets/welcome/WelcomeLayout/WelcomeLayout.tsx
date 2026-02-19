import { FC, ReactNode } from 'react';

import { WelcomeHeader } from '@/fsd/widgets/welcome/WelcomeHeader';

import s from './WelcomeLayout.module.scss';

interface IProps {
  children: ReactNode;
  heading?: string;
  step?: string;
  steps?: string;
}

export const WelcomeLayout: FC<IProps> = ({ children, step, heading, steps }) => (
  <div className={s.wrapper}>
    <div className={s.header}>
      <WelcomeHeader />
    </div>

    {step && steps && <p className={s.text}>{`Шаг ${step}/${steps}`}</p>}

    {heading && <h3 className={s.title}>{heading}</h3>}

    <div className={s.container}>{children}</div>
  </div>
);
