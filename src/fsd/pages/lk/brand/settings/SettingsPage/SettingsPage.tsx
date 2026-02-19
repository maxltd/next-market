import Link from 'next/link';
import { FC } from 'react';

import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import type { TStackNavItem } from '@/uix/widgets/nav';
import { StackNav } from '@/uix/widgets/nav';

import { ReturnBackButton } from '../../components';

const menuItems: TStackNavItem[] = [
  {
    title: 'Витрины',
    description: 'Управляйте витринами и информацией о бренде',
    href: '/lk/brand/showcases'
  },
  {
    title: 'Общие настройки',
    description: 'Просмотрите и обновите свой адрес и информацию о компании.',
    href: '/lk/brand/settings/company'
  },
  {
    title: 'Настройки доставки',
    description: 'Управляйте местом доставки продуктов и соответствующими расходами на доставку.',
    href: '/lk/brand/delivery'
  },
  {
    title: 'Счета и расчеты',
    description: 'Подтвердите свои данные, чтобы начать принимать платежи.',
    href: '/lk/brand/accounts'
  },
  {
    title: 'Информация об Учетной записи',
    description: 'Активируйте свою учетную запись и просмотрите детали',
    href: '/lk/brand/settings/account'
  },
  {
    title: 'Пользователи',
    description: 'Добавляйте новых сотрудников и управляйте их разрешениями.',
    href: '/lk/brand/settings/employee'
  }
];

export const SettingsPage: FC = () => (
  <CommonBrandLayout>
    <ReturnBackButton href="/lk/brand" linkText="Панель приборов" heading="Настройки" />

    <StackNav className="uix-x-widget-nav-stack-nav" items={menuItems} linkElement={Link} />
  </CommonBrandLayout>
);
