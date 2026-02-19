import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, ReactNode, useCallback } from 'react';

import { HeaderBrand } from '../../HeaderBrand';
import { AccountsSettlements } from './icons/AccountsSettlements';
import { AnalyticsIcons } from './icons/AnalyticsIcons';
import { BulkPricesIcon } from './icons/BulkPricesIcon';
import { CollectionsIcon } from './icons/CollectionsIcon';
import { CompaniesIcon } from './icons/CompaniesIcon';
import { CrmIcon } from './icons/CrmIcon';
import { DashboardIcon } from './icons/DashboardIcon';
import { DiscountsIcon } from './icons/DiscountsIcon';
import { ImportExportIcon } from './icons/ImportExportIcon';
import { InviteSellersIcon } from './icons/InviteSellersIcon';
import { MessageIcon } from './icons/MessageIcon';
import { OrdersIcon } from './icons/OrdersIcon';
import { PotentialBuyers } from './icons/PotentialBuyers';
import { ProductsIcon } from './icons/ProductsIcon';
import { ReviewsIcon } from './icons/ReviewsIcon';
import { SettingIcon } from './icons/SettingIcon';
import { StockIcon } from './icons/StockIcon';

import s from './CommonBrandLayout.module.scss';

interface IProps {
  children: ReactNode;
  classNameChildren?: string;
  isAccountChecked?: boolean;
}

export const CommonBrandLayout: FC<IProps> = ({
  children,
  classNameChildren,
  isAccountChecked
}) => {
  const router = useRouter();

  const getItemClass = useCallback(
    (pathnames: (string | RegExp)[]) => {
      const isActive = pathnames.find((p) =>
        p instanceof RegExp ? p.test(router.pathname) : p === router.pathname
      );

      return `${s.navitem} ${isActive ? s.active : ''}`;
    },
    [router]
  );

  return (
    <main className={s.main}>
      <HeaderBrand />

      <div className={s.wrapper}>
        <div className={s.content}>
          <div className={s.container}>
            <div className={s.column}>
              <nav className={!isAccountChecked ? s.navbar : s.navbarLock}>
                <Link className={getItemClass(['/lk/brand'])} href="/lk/brand">
                  <DashboardIcon />

                  <span>Панель приборов</span>
                </Link>

                <h1 className={s.title}>Инсайты</h1>

                <Link className={getItemClass(['/lk/brand/analytics'])} href="/lk/brand/analytics">
                  <AnalyticsIcons />

                  <span>Аналитика</span>
                </Link>

                <h1 className={s.title}>Заказы</h1>

                <Link className={getItemClass(['/lk/brand/orders'])} href="/lk/brand/orders">
                  <OrdersIcon />

                  <span>Заказы</span>
                </Link>

                <Link
                  className={getItemClass([
                    '/lk/brand/accounts',
                    '/lk/brand/accounts/future',
                    '/lk/brand/accounts/next',
                    '/lk/brand/accounts/all',
                    '/lk/brand/accounts/add',
                    '/lk/brand/accounts/[uid]'
                  ])}
                  href="/lk/brand/accounts"
                >
                  <AccountsSettlements />

                  <span>Счета и расчеты</span>
                </Link>

                <h1 className={s.title}>Каталог</h1>

                <Link
                  className={getItemClass([
                    '/lk/brand/products',
                    '/lk/brand/products/published',
                    '/lk/brand/products/not-published',
                    '/lk/brand/products/sold-out',
                    '/lk/brand/products/bestsellers',
                    '/lk/brand/products/ordered',
                    '/lk/brand/products/sort',
                    '/lk/brand/products/new'
                  ])}
                  href="/lk/brand/products"
                >
                  <ProductsIcon />

                  <span>Товары</span>
                </Link>

                <Link
                  className={getItemClass(['/lk/brand/collections'])}
                  href="/lk/brand/collections"
                >
                  <CollectionsIcon />

                  <span>Коллекции</span>
                </Link>

                <Link className={getItemClass(['/lk/brand/stock'])} href="/lk/brand/stock">
                  <StockIcon />

                  <span>Склад</span>
                </Link>

                <Link
                  className={getItemClass(['/lk/brand/products/import'])}
                  href="/lk/brand/products/import"
                >
                  <ImportExportIcon />

                  <span>Импорт/Экспорт</span>
                </Link>

                <h1 className={s.title}>Маркетинг</h1>

                <Link
                  className={getItemClass(['/lk/brand/advertising'])}
                  href="/lk/brand/advertising"
                >
                  <CompaniesIcon />

                  <span>Кампании</span>
                </Link>

                <Link className={getItemClass(['/lk/brand/wholesale'])} href="/lk/brand/wholesale">
                  <BulkPricesIcon />

                  <span>Оптовые цены</span>
                </Link>

                <Link className={getItemClass(['/lk/brand/discounts'])} href="/lk/brand/discounts">
                  <DiscountsIcon />

                  <span>Скидки</span>
                </Link>

                <Link
                  className={getItemClass(['/lk/brand/potential-buyers'])}
                  href="/lk/brand/potential-buyers"
                >
                  <PotentialBuyers />

                  <span>Потенциальные покупатели</span>
                </Link>

                <h1 className={s.title}>Клиенты</h1>

                <Link className={getItemClass(['/lk/brand/crm'])} href="/lk/brand/crm">
                  <CrmIcon />

                  <span>CRM</span>
                </Link>

                <Link className={getItemClass(['/lk/brand/inbox'])} href="/lk/brand/inbox">
                  <MessageIcon />

                  <span>Входящие</span>
                </Link>

                <Link className={getItemClass(['/lk/brand/reviews'])} href="/lk/brand/reviews">
                  <ReviewsIcon />

                  <span>Отзывы</span>
                </Link>

                <Link className={getItemClass(['/lk/brand/referrals'])} href="/lk/brand/referrals">
                  <InviteSellersIcon />

                  <span>Пригласить продавцов</span>
                </Link>
              </nav>

              <div className={s.end}>
                <Link className={getItemClass(['/lk/brand/settings'])} href="/lk/brand/settings">
                  <SettingIcon />

                  <span>Настройки</span>
                </Link>
              </div>
            </div>

            <div className={s.item}>
              <div className={classNameChildren}>{children}</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
