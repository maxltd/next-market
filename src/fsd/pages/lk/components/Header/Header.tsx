import Link from 'next/link';
import { FC } from 'react';

import { InputSearch } from './components/InputSearch';

import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { MessageIcon } from '@/fsd/shared/assets/icons/MessageIcon';
import { ProfileIcon } from '@/fsd/shared/assets/icons/ProfileIcon';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';
import { LogoIcon } from './icons/LogoIcon';

import s from './Header.module.scss';

export const Header: FC = () => (
  <header className={s.container}>
    <div className={s.inner}>
      <div
        className={s.content_wrapper}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}
      >
        <div className={s.top_row}>
          <Link href="/" className={s.logo}>
            <LogoIcon />
          </Link>

          <InputSearch placeholder="Введите название товара или бренда" />
        </div>

        <div className={s.iconsSection}>
          <MessageIcon />

          <HeartOutlineIcon />

          <ProfileIcon />

          <BasketIcon />
        </div>
      </div>

      <div className={s.menu}>
        <div className={s.drop_down_Categories}>
          <p>Категории </p>

          <ArrowDownIcon />
        </div>

        <nav className={s.navigation}>
          <a href="">Горячие предложения -10%</a>

          <a href="">Проблеск Рождества</a>
        </nav>
      </div>
    </div>
  </header>
);
