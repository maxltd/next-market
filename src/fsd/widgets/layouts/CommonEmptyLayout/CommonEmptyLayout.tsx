import { FC, ReactNode } from 'react';
import clsx from 'clsx';

import { Footer } from '@/fsd/widgets/Footer';

import { HeaderBuyer } from '../../HeaderBuyer';
import s from './CommonEmptyLayout.module.scss';

interface IProps {
  classNameHeader?: string;
  children: ReactNode;
  centeredContent?: boolean;
}

export const CommonEmptyLayout: FC<IProps> = ({ children, classNameHeader, centeredContent = false }) => {
  return (
    <main className={s.main}>
      <HeaderBuyer className={classNameHeader} />

      <div className={s.wrapper}>
        <div className={s.container}>
          <div className={clsx(s.layout, centeredContent && s.centeredContent)}>
            {children}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};
