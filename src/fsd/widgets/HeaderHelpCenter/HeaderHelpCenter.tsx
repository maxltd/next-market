import Link from 'next/link';
import { FC, useCallback, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { MessageIcon } from '@/fsd/shared/assets/icons/MessageIcon';
import { ProfileIcon } from '@/fsd/shared/assets/icons/ProfileIcon';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { LoginModal } from '@/fsd/shared/ui/Modal/LoginModal';
import { Button } from '@/uix/components/buttons';

import { LogoIcon } from '../Header/icons/LogoIcon';

import s from './HeaderHelpCenter.module.scss';

interface IProps {
  className?: string;
}

export const HeaderHelpCenter: FC<IProps> = ({ className = '' }) => {
  const { isAuthorized, user } = useCurrentAccount();

  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);

  const toggleLoginModalVisible = useCallback(() => {
    setIsLoginModalVisible((isLoginModalVisible) => !isLoginModalVisible);
  }, []);

  return (
    <header className={`${s.container} ${className}`}>
      <div className={s.CommonHeader__inner}>
        <div className={s.CommonHeader__topRow}>
          <Link href="/" className={s.CommonHeader__logo}>
            <LogoIcon />
          </Link>

          <Link href="/help-center/seller">Для продавцов</Link>

          <Link className={s.thelink} href="/help-center/brand">
            Для брендов
          </Link>

          {isAuthorized ? (
            <div className={s.CommonHeader__authUser}>
              {user?.type === EUserType.brand && (
                <Button href="/lk/brand" preset="secondaryLink">
                  ЛИЧНЫЙ КАБИНЕТ
                </Button>
              )}

              <Link href="/lk/buyer/inbox">
                <MessageIcon />
              </Link>

              <Link href="/lk/buyer/favorites">
                <HeartOutlineIcon />
              </Link>

              <Link href="/lk/buyer">
                <ProfileIcon />
              </Link>

              <Link href="/lk/buyer/cart">
                <BasketIcon />
              </Link>
            </div>
          ) : (
            <div className={s.CommonHeader__auth}>
              <Link href="/help-center/query">Отправить запрос</Link>

              <Button className="uix-x-button-secondary" onClick={toggleLoginModalVisible}>
                Войти
              </Button>

              <LoginModal opened={isLoginModalVisible} onClose={toggleLoginModalVisible} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
