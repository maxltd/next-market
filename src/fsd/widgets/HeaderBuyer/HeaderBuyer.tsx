import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import { FC, useMemo, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { useGetBestShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { InputSearch } from '@/fsd/pages/categories/CategoryPage/InputSearch/InputSearch';
import { RegistrationModal } from '@/fsd/pages/home/HomeGuestsDarkPage/modal/RegistrationModal';
import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { ArrowIcon } from '@/fsd/shared/assets/icons/ArrowIcon';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { InvitationsIcon } from '@/fsd/shared/assets/icons/InvitationsIcon';
import { AccountIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/AccountIcon';
import { BrandIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/BrandIcon';
import { EmailSettingIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/EmailSettingIcon';
import { GoOutIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/GoOutIcon';
import { ScoreIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/ScoreIcon';
import { MessageIcon } from '@/fsd/shared/assets/icons/MessageIcon';
import { ProfileIcon } from '@/fsd/shared/assets/icons/ProfileIcon';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { LoginModal } from '@/fsd/shared/ui/Modal/LoginModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Button } from '@/uix/components/buttons';
import { MenuIcon } from '@/uix/icons/MenuIcon';

import { DashboardIcon } from '../layouts/CommonBrandLayout/icons/DashboardIcon';
import { OrdersIcon } from '../layouts/CommonBrandLayout/icons/OrdersIcon';
import { Basket } from './components/Basket';
import { Menu } from './components/Menu';
import { LogoIcon } from './icons/LogoIcon';

import s from './HeaderBuyer.module.scss';

interface IProps {
  className?: string;
}

export const HeaderBuyer: FC<IProps> = ({ className = '' }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: categoryData } = useGetPublicCategoriesQuery();
  const { data: bestShowcasesData } = useGetBestShowcasesQuery();
  const { isAuthorized, user } = useCurrentAccount();
  const { accountBuyer, accountBrand } = useCurrentAccount();

  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);
  const [isSignupModalOpened, setIsSignupModalOpened] = useState(false);
  const [isBurgerActive, setIsBurgerActive] = useState(false);
  const [isCategoryBurgerActive, setIsCategoryBurgerActive] = useState(false);
  const [currentCategoryNumber, setCurrentCategoryNumber] = useState<string>('0');

  const categoryList = useMemo(() => categoryData?.data || [], [categoryData]);

  const firstLevelCategories = useMemo(() => {
    const firstZeroLevelCategory = categoryList.find((c) => !c.parent_id);

    return firstZeroLevelCategory
      ? categoryList.filter((category) => category.parent_id === firstZeroLevelCategory.id)
      : [];
  }, [categoryList]);

  const bestShowcases =
    bestShowcasesData?.data?.find((item) => item.category_id === currentCategoryNumber)
      ?.showcases || [];

  return (
    <>
      <header className={`${s.container} ${className}`}>
        <div className={s.CommonHeader__inner}>
          <div className={s.CommonHeader__topRow}>
            {isAuthorized ? (
              <MenuIcon className={s.burger} onClick={() => setIsCategoryBurgerActive(true)} />
            ) : (
              ''
            )}

            <Link href="/" className={s.CommonHeader__logo}>
              <LogoIcon />
            </Link>

            <div className={s.input}>
              <InputSearch placeholder="Введите название товара или бренда" />
            </div>

            {isAuthorized ? (
              <div className={s.CommonHeader__authUser}>
                <Button
                  href={user?.type === EUserType.brand ? '/lk/brand' : '/lk/buyer'}
                  preset="secondaryLink"
                >
                  ЛИЧНЫЙ КАБИНЕТ
                </Button>

                <Link href="/lk/buyer/inbox">
                  <MessageIcon />
                </Link>

                <Link href="/lk/buyer/favorites">
                  <HeartOutlineIcon />
                </Link>

                <Button className={s.profileButton} onClick={() => setIsBurgerActive(true)}>
                  <ProfileIcon />
                </Button>

                <Link href="/lk/buyer/" className={s.profileLink}>
                  <ProfileIcon />
                </Link>

                <Basket />
              </div>
            ) : (
              <div className={s.CommonHeader__auth}>
                <div className={s.CommonHeader__auth__mobile}>
                  <Button onClick={() => setIsSignupModalOpened(true)}>
                    <ProfileIcon />
                  </Button>
                </div>

                <div className={s.CommonHeader__auth__desktop}>
                  <Link href="/increasing-sales" className={s.CommonHeader__authLink}>
                    Для брендов
                  </Link>

                  <Text
                    onClick={() => setIsLoginModalVisible(true)}
                    className={s.CommonHeader__authLink}
                  >
                    Войти
                  </Text>

                  <Button preset="secondary" onClick={() => setIsSignupModalOpened(true)}>
                    ЗАРЕГИСТРИРОВАТЬСЯ
                  </Button>
                </div>

                <RegistrationModal
                  userType={pathname === '/increasing-sales' ? EUserType.brand : EUserType.buyer}
                  opened={isSignupModalOpened}
                  onClose={() => setIsSignupModalOpened(false)}
                />

                <LoginModal
                  opened={isLoginModalVisible}
                  onClose={() => setIsLoginModalVisible(false)}
                />
              </div>
            )}
          </div>

          <div className={s.buttonMobile}>
            <Button
              href={user?.type === EUserType.brand ? '/lk/brand' : '/lk/buyer'}
              preset="secondaryLink"
            >
              ЛИЧНЫЙ КАБИНЕТ
            </Button>
          </div>

          <div className={s.inputMobile}>
            <InputSearch placeholder="Введите название товара или бренда" />
          </div>

          <nav className={s.CommonHeader__nav}>
            <div className={s.nav_link__wrapper}>
              <Link href="#" className={s.CommonHeader__navLink}>
                Категории <ArrowDownIcon />
              </Link>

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

      <div
        className={`${s.categoryMobile} ${isCategoryBurgerActive ? s.active : ''}`}
        onClick={(e) => {
          e.preventDefault();

          if (e.target === e.currentTarget) {
            setIsCategoryBurgerActive(false);
          }
        }}
      >
        <div className={`${s.categoryMobileWrapper} ${isCategoryBurgerActive ? s.active : ''}`}>
          <div className={s.categoryHeading}>
            <Button onClick={() => setCurrentCategoryNumber('0')}>
              <ChevronLeftIcon />
            </Button>

            <h3>Категории</h3>

            <Button onClick={() => setIsCategoryBurgerActive(false)}>
              <CloseIcon />
            </Button>
          </div>

          {currentCategoryNumber === '0' ? (
            <div className={s.categoriesMob}>
              {firstLevelCategories.map((category) => (
                <div
                  className={s.categoryItem}
                  key={category.id}
                  onClick={() => setCurrentCategoryNumber(category.id)}
                >
                  <Image src={category.image || ''} alt="category image" width={60} height={60} />

                  <h6>{category.title}</h6>

                  <Button className={s.categoryItem__btn}>
                    <ArrowIcon />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {categoryList
                .filter((item) => item.parent_id === currentCategoryNumber)
                .map((item) => (
                  <Link className={s.subcategories} key={item.path} href={`/${item.path}`}>
                    {item.title}
                  </Link>
                ))}

              {Boolean(bestShowcases.length) && <h6 className={s.showcaseTitle}>Лучшие бренды</h6>}

              {bestShowcases.map((showcase) => (
                <Link href={`/brands/${showcase.id}`} key={showcase.id} className={s.showcase}>
                  <Image
                    src={showcase.logo_file?.path || '/assets/images/crop.png'}
                    alt=""
                    width={36}
                    height={36}
                  />

                  <h6>{showcase.shop_name}</h6>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={`${s.mobileMenu} ${isBurgerActive ? s.active : ''}`}>
        <h3 className={s.menuHeading}>
          <span>Привет, </span>

          <span>{accountBuyer?.name ?? accountBrand?.name}</span>
        </h3>

        <Button>
          <CloseIcon className={s.closeIcon} onClick={() => setIsBurgerActive(false)} />
        </Button>

        <nav className={s.nav}>
          <Link
            href="/lk/buyer"
            className={`${s.item} ${router.pathname === '/lk/buyer' ? s.itemActive : ''}`}
          >
            <DashboardIcon />

            <span>Панель приборов</span>
          </Link>

          <Link
            href="/lk/buyer/orders"
            className={`${s.item} ${router.pathname === '/lk/buyer/orders' ? s.itemActive : ''}`}
          >
            <OrdersIcon />

            <span>Заказы</span>
          </Link>

          <Link
            href="/lk/buyer/invoices"
            className={`${s.item} ${router.pathname === '/lk/buyer/invoices' ? s.itemActive : ''}`}
          >
            <ScoreIcon />

            <span>Счета</span>
          </Link>

          <Link
            href="/lk/buyer/brands"
            className={`${s.item} ${router.pathname === '/lk/buyer/brands' ? s.itemActive : ''}`}
          >
            <BrandIcon />

            <span>Бренды</span>
          </Link>

          <Link
            href="/lk/buyer/favorites"
            className={`${s.item} ${router.pathname === '/lk/buyer/favorites' ? s.itemActive : ''}`}
          >
            <HeartOutlineIcon />

            <span>Избранное</span>
          </Link>

          {false && (
            <Link
              href="/lk/buyer/referrals"
              className={`${s.item} ${
                router.pathname === '/lk/buyer/referrals' ? s.itemActive : ''
              }`}
            >
              <InvitationsIcon />

              <span>Приглашения</span>
            </Link>
          )}

          <Link
            href="/lk/buyer/inbox"
            className={`${s.item} ${router.pathname === '/lk/buyer/inbox' ? s.itemActive : ''}`}
          >
            <MessageIcon />

            <span>Входящие</span>

            {false && <span className={s.newMessage}>+1</span>}
          </Link>

          {true && (
            <Link
              href="/lk/buyer/profile"
              className={`${s.item} ${router.pathname === '/lk/buyer/profile' ? s.itemActive : ''}`}
            >
              <AccountIcon />

              <span>Информация об учетной записи</span>
            </Link>
          )}

          {true && (
            <Link
              href="/lk/buyer/email-settings"
              className={`${s.item} ${
                router.pathname === '/lk/buyer/email-settings' ? s.itemActive : ''
              }`}
            >
              <EmailSettingIcon />

              <span>Настройки почты</span>
            </Link>
          )}

          <Link
            href="#"
            className={s.item}
            onClick={(e) => {
              e.preventDefault();
              signOut();
            }}
          >
            <GoOutIcon />

            <span>Выйти</span>
          </Link>
        </nav>
      </div>
    </>
  );
};
