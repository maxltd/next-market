import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { RegistrationModal } from '@/fsd/pages/home/HomeGuestsDarkPage/modal/RegistrationModal';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { LoginModal } from '@/fsd/shared/ui/Modal/LoginModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Button } from '@/uix/components/buttons';

import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { MessageIcon } from '@/fsd/shared/assets/icons/MessageIcon';
import { ProfileIcon } from '@/fsd/shared/assets/icons/ProfileIcon';

import { PopUpCard } from '@/fsd/pages/ProductPage/components/PopUpCard/PopUpCard';
import s from './NavigationUser.module.scss';

interface IProps {}

export const NavigationUser: FC<IProps> = () => {
  const pathname = usePathname();
  const { isAuthorized, user } = useCurrentAccount();

  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);
  const [isSignupModalOpened, setIsSignupModalOpened] = useState(false);
  const [opened, setOpened] = useState<boolean>(false);

  if (isAuthorized) {
    return (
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

        <div className={s.cartButton} onClick={() => setOpened(!opened)}>
          <BasketIcon />

          <PopUpCard opened={opened} className={s.cart} cart={null} />
        </div>
      </div>
    );
  }

  return (
    <div className={s.CommonHeader__auth}>
      <Link href="/increasing-sales" className={s.CommonHeader__authLink}>
        Для брендов
      </Link>

      <Text onClick={() => setIsLoginModalVisible(true)} className={s.CommonHeader__authLink}>
        Войти
      </Text>

      <Button preset="secondary" onClick={() => setIsSignupModalOpened(true)}>
        ЗАРЕГИСТРИРОВАТЬСЯ
      </Button>

      <RegistrationModal
        userType={pathname === '/increasing-sales' ? EUserType.brand : EUserType.buyer}
        opened={isSignupModalOpened}
        onClose={() => setIsSignupModalOpened(false)}
      />

      <LoginModal opened={isLoginModalVisible} onClose={() => setIsLoginModalVisible(false)} />
    </div>
  );
};
