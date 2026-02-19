import { FC, ReactNode } from 'react';

import { useScrollPosition } from '@/fsd/shared/hooks/useScrollPosition';
import { Footer } from '@/fsd/widgets/Footer';
import { HeaderBuyer } from '@/fsd/widgets/HeaderBuyer';

import { RegistrationForm } from '../../RegistrationForm/RegistrationForm';

import s from './CommonGuestLayout.module.scss';

interface IProps {
  children: ReactNode;
  form?: boolean;
  isOpening?: boolean;
  isDark?: boolean;
}

export const CommonGuestLayout: FC<IProps> = ({ children, form, isOpening, isDark }) => {
  const scrollPosition = useScrollPosition();

  const isVisibleForm = scrollPosition >= 1000;

  return (
    <main className={s.main}>
      {isOpening && (
        <p className={s.upheader}>
          <b>Официальный запуск 1 февраля.</b> Регистрация брендов открыта
        </p>
      )}

      <HeaderBuyer />

      <div className={`${s.wrapper} ${isDark ? s.wrapperDark : ''}`}>
        <div className={s.container}>{children}</div>
      </div>

      <Footer />

      {form && (
        <div className={`${s.registration}  ${isVisibleForm ? s.registrationVisible : ''}`}>
          <div className={s.wrapperForm}>
            <p className={s.subfooter}>Продавайте тысячам ритейлеров по всей России и СНГ</p>

            <RegistrationForm formFieldClassName={s.formFieldClassName} />
          </div>
        </div>
      )}
    </main>
  );
};
