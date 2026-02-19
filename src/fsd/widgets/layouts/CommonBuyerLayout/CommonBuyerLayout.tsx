import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, ReactNode } from 'react';

import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { InvitationsIcon } from '@/fsd/shared/assets/icons/InvitationsIcon';
import { AccountIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/AccountIcon';
import { BrandIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/BrandIcon';
import { DashboardIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/DashboardIcon';
import { EmailSettingIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/EmailSettingIcon';
import { GoOutIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/GoOutIcon';
import { ScoreIcon } from '@/fsd/shared/assets/icons/LKLayoutItems/ScoreIcon';
import { MessageIcon } from '@/fsd/shared/assets/icons/MessageIcon';
import { Footer } from '@/fsd/widgets/Footer';

import { HeaderBuyer } from '../../HeaderBuyer';
import { OrdersIcon } from '../CommonBrandLayout/icons/OrdersIcon';

import s from './CommonBuyerLayout.module.scss';

interface IProps {
  classNameHeader?: string;
  children: ReactNode;
}

export const CommonBuyerLayout: FC<IProps> = ({ children, classNameHeader }) => {
  const router = useRouter();

  return (
    <main className={s.main}>
      <HeaderBuyer className={classNameHeader} />

      <div className={s.wrapper}>
        <div className={s.container}>
          <div className={s.layout}>
            <div className={s.columns}>
              <div className={s.column}>
                <nav>
                  <Link
                    href="/lk/buyer"
                    className={`${s.item} ${router.pathname === '/lk/buyer' ? s.itemActive : ''}`}
                  >
                    <DashboardIcon />

                    <span>Панель приборов</span>
                  </Link>

                  <Link
                    href="/lk/buyer/orders"
                    className={`${s.item} ${
                      ['/lk/buyer/orders/[uid]', '/lk/buyer/orders'].includes(router.pathname)
                        ? s.itemActive
                        : ''
                    }`}
                  >
                    <OrdersIcon />

                    <span>Заказы</span>
                  </Link>

                  <Link
                    href="/lk/buyer/invoices"
                    className={`${s.item} ${
                      router.pathname === '/lk/buyer/invoices' ? s.itemActive : ''
                    }`}
                  >
                    <ScoreIcon />

                    <span>Счета</span>
                  </Link>

                  <Link
                    href="/lk/buyer/brands"
                    className={`${s.item} ${
                      router.pathname === '/lk/buyer/brands' ? s.itemActive : ''
                    }`}
                  >
                    <BrandIcon />

                    <span>Бренды</span>
                  </Link>

                  <Link
                    href="/lk/buyer/favorites"
                    className={`${s.item} ${
                      router.pathname === '/lk/buyer/favorites' ? s.itemActive : ''
                    }`}
                  >
                    <HeartOutlineIcon />

                    <span>Избранное</span>
                  </Link>

                  <Link
                    href="/lk/buyer/referrals"
                    className={`${s.item} ${
                      [
                        '/lk/buyer/referrals',
                        '/lk/buyer/referrals/buyers',
                        '/lk/buyer/referrals/brands'
                      ].includes(router.pathname)
                        ? s.itemActive
                        : ''
                    }`}
                  >
                    <InvitationsIcon />

                    <span>Приглашения</span>
                  </Link>

                  <Link
                    href="/lk/buyer/inbox"
                    className={`${s.item} ${
                      router.pathname === '/lk/buyer/inbox' ? s.itemActive : ''
                    }`}
                  >
                    <MessageIcon />

                    <span>Входящие</span>

                    {false && <span className={s.newMessage}>+1</span>}
                  </Link>

                  <Link
                    href="/lk/buyer/profile"
                    className={`${s.item} ${
                      router.pathname === '/lk/buyer/profile' ? s.itemActive : ''
                    }`}
                  >
                    <AccountIcon />

                    <span>Информация об учетной записи</span>
                  </Link>

                  <Link
                    href="/lk/buyer/email-settings"
                    className={`${s.item} ${
                      router.pathname === '/lk/buyer/email-settings' ? s.itemActive : ''
                    }`}
                  >
                    <EmailSettingIcon />

                    <span>Настройки почты</span>
                  </Link>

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

              <div className={s.item}>{children}</div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};
