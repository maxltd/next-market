import { FC, ReactNode } from 'react';

import { Footer } from '@/fsd/widgets/Footer';

import { HeaderHelpCenter } from '../../HeaderHelpCenter';

import s from './CommonHelpCenterLayout.module.scss';

interface IProps {
  children: ReactNode;
}

export const CommonHelpCenterLayout: FC<IProps> = ({ children }) => (
  <main className={s.main}>
    <HeaderHelpCenter />

    <div className={s.wrapper}>
      <div className={s.container}>{children}</div>
    </div>

    <Footer />
  </main>
);
