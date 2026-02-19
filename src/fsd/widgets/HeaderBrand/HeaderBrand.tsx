import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { FC } from 'react';
import clsx from 'clsx';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import { LogoIcon } from '../Header/icons/LogoIcon';
import { ButtonShowcase } from './ButtonShowcase';
import { MobileMenu } from './MobileMenu';

import s from './HeaderBrand.module.scss';

export const HeaderBrand: FC = () => {
  const { accountBrand } = useCurrentAccount();

  const title = `${accountBrand?.name || ''} ${accountBrand?.surname || ''}`;

  return (
    <main className={s.main}>
      <MobileMenu brandName={accountBrand?.name || ''} />

      <div className={s.logo}>
        <Link href="/">
          <LogoIcon />
        </Link>
      </div>

      <div className={s.content}>
        <ButtonShowcase className={s.buttonShowcase} />

        <div className={clsx(s.transparent, s.accountMenu)}>
          <div className={s.item}>
            <div className={s.accountMenuInfo}>
              <Title type="h6">{title}</Title>

              <Text style="p5">{accountBrand?.company_title}</Text>
            </div>

            <ArrowDownIcon />

            <div className={s.accountMenuPopup}>
              <Text>
                <a href="https://t.me/help_mono" target="_blank">
                  Поддержка
                </a>
              </Text>

              <Text onClick={signOut}>Выйти</Text>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
