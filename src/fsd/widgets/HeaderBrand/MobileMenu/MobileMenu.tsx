import { FC, useState } from 'react';
import Link from 'next/link';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { DashboardIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/DashboardIcon';
import { AnalyticsIcons } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/AnalyticsIcons';
import { OrdersIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/OrdersIcon';
import { AccountsSettlements } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/AccountsSettlements';
import { ProductsIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/ProductsIcon';
import { CollectionsIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/CollectionsIcon';
import { StockIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/StockIcon';
import { ImportExportIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/ImportExportIcon';
import { CompaniesIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/CompaniesIcon';
import { BulkPricesIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/BulkPricesIcon';
import { DiscountsIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/DiscountsIcon';
import { PotentialBuyers } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/PotentialBuyers';
import { CrmIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/CrmIcon';
import { MessageIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/MessageIcon';
import { ReviewsIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/ReviewsIcon';
import { InviteSellersIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/InviteSellersIcon';
import { SettingIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/SettingIcon';

import { ButtonShowcase } from '../ButtonShowcase';

import s from './MobileMenu.module.scss';

interface IProps {
  brandName: string
}

export const MobileMenu: FC<IProps> = ({brandName}) => {
  const [isBurgerActive, setIsBurgerActive] = useState(false);

  return (
    <>
      <div className={s.burgerIcon} onClick={() => setIsBurgerActive(!isBurgerActive)}>
        <span />

        <span />

        <span />
      </div>

      <div className={isBurgerActive ? s.burger : s.burgerNone}>
        <div className={s.burgerHeader}>
          <h3>Привет, {brandName}</h3>

          <CloseIcon className={s.closeIcon} onClick={() => setIsBurgerActive(!isBurgerActive)} />
        </div>

        <div className={s.column}>
          <nav className={s.nav}>
            <ButtonShowcase className={s.columnItem} />

            <Link className={s.columnItem} href="/lk/brand">
              <DashboardIcon />

              <span>Панель приборов</span>
            </Link>

            <h1 className={s.title}>Инсайты</h1>

            <Link className={s.columnItem} href="/lk/brand/analytics">
              <AnalyticsIcons />

              <span>Аналитика</span>
            </Link>

            <h1 className={s.title}>Заказы</h1>

            <Link className={s.columnItem} href="/lk/brand/orders">
              <OrdersIcon />

              <span>Заказы</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/accounts">
              <AccountsSettlements />

              <span>Счета и расчеты</span>
            </Link>

            <h1 className={s.title}>Каталог</h1>

            <Link className={s.columnItem} href="/lk/brand/products">
              <ProductsIcon />

              <span>Товары</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/collections">
              <CollectionsIcon />

              <span>Коллекции</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/stock">
              <StockIcon />

              <span>Склад</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/products/import">
              <ImportExportIcon />

              <span>Импорт/Экспорт</span>
            </Link>

            <h1 className={s.title}>Маркетинг</h1>

            <Link className={s.columnItem} href="/lk/brand/advertising">
              <CompaniesIcon />

              <span>Компании</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/wholesale">
              <BulkPricesIcon />

              <span>Оптовые цены</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/discounts">
              <DiscountsIcon />

              <span>Скидки</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/potential-buyers">
              <PotentialBuyers />

              <span>Потенциальные покупатели</span>
            </Link>

            <h1 className={s.title}>Клиенты</h1>

            <Link className={s.columnItem} href="/lk/brand/crm">
              <CrmIcon />

              <span>CRM</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/inbox">
              <MessageIcon />

              <span>Входящие</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/reviews">
              <ReviewsIcon />

              <span>Отзывы</span>
            </Link>

            <Link className={s.columnItem} href="/lk/brand/referrals">
              <InviteSellersIcon />

              <span>Пригласить продавцов</span>
            </Link>

            <Link className={`${s.columnItem} ${s.end}`} href="/lk/brand/settings">
              <SettingIcon />

              <span>Настройки</span>
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};
