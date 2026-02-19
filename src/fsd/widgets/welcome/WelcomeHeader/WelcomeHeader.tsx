import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { FC } from 'react';

import { Button } from '@/uix/components/buttons';

import { LogoIcon } from './icons/LogoIcon';

import s from './WelcomeHeader.module.scss';

export const WelcomeHeader: FC = () => (
  <header className={s.container}>
    <div className="CommonHeader__inner">
      <div className="CommonHeader__top-row">
        <Link href="/" className="CommonHeader__logo">
          <LogoIcon />
        </Link>

        <div className="CommonHeader__auth">
          <Button preset="secondary" onClick={() => signOut()}>
            Выйти
          </Button>

          <span className="CommonHeader__span" onClick={() => signOut()}>
            Выйти
          </span>
        </div>
      </div>
    </div>
  </header>
);
