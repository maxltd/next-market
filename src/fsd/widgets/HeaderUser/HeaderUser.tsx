'use client';

import Link from 'next/link';
import { FC } from 'react';

import { InputSearch } from '@/fsd/pages/categories/CategoryPage/InputSearch/InputSearch';
import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { MessageIcon } from '@/fsd/shared/assets/icons/MessageIcon';
import { ProfileIcon } from '@/fsd/shared/assets/icons/ProfileIcon';
import { LogoIcon } from '@/fsd/widgets/welcome/WelcomeHeader/icons/LogoIcon';

import s from './HeaderUser.module.scss';

export const HeaderUser: FC = () => (
  <>
    <header className={s.container}>
      <div className="CommonHeader__inner">
        <div className="CommonHeader__top-row">
          <Link href="/" className="CommonHeader__logo">
            <LogoIcon />
          </Link>

          <InputSearch placeholder="Введите название товара или бренда" />

          <div className="CommonHeader__auth">
            <MessageIcon />

            <HeartOutlineIcon />

            <ProfileIcon />

            <BasketIcon />
          </div>
        </div>
      </div>
    </header>
  </>
);
