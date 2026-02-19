import Link from 'next/link';
import { FC } from 'react';

import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';

import { InputSearch } from './components/InputSearch';
import { Menu } from './components/Menu';
import { NavigationUser } from './components/NavigationUser';
import { LogoIcon } from './icons/LogoIcon';

import s from './Header.module.scss';

interface IProps {
  className?: string;
}

export const Header: FC<IProps> = ({ className = '' }) => {
  const { data: categoryData } = useGetPublicCategoriesQuery();

  const categoryList = categoryData?.data || [];

  return (
    <header className={`${s.container} ${className}`}>
      <div className={s.CommonHeader__inner}>
        <div className={s.CommonHeader__topRow}>
          <Link href="/" className={s.CommonHeader__logo}>
            <LogoIcon />
          </Link>

          <div className={s.input}>
            <InputSearch placeholder="Введите название товара или бренда" />
          </div>

          <NavigationUser />
        </div>

        <nav className={s.CommonHeader__nav}>
          <div className={s.nav_link__wrapper}>
            <p className={s.CommonHeader__navLink}>Категории</p>

            <div className={s.menuOnHover}>
              <Menu className={s.menu_active} categories={categoryList} />
            </div>
          </div>

          <Link href="/profitable" className={s.CommonHeader__navLink}>
            Выгодные предложения
          </Link>
        </nav>
      </div>
    </header>
  );
};
