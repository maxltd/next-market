import { FC } from 'react';

import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CompleteSteps, ReturnBackButton } from '../components';

import { BrandRow, type IBrandRowItem } from '../../components/BrandRow';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import s from './PotentialBuyersEmpty.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Клиенты', href: '/lk/brand/crm' },
  { name: 'Группы клиентов', href: '/lk/brand/crm/group' },
  { name: 'Подписчики', href: '/lk/brand/crm/your-subscribers' },
  { name: 'Приглашения' },
  { name: 'Потенциальные покупатели', isActive: true, href: '/lk/brand/potential-buyers' }
];

const PotentialBuyersEmpty: FC = () => (
  <CommonBrandLayout>
    <CompleteSteps withRow />

    <ReturnBackButton
      className={s.returnBackButton}
      href="/lk/brand"
      linkText="Панель приборов"
      heading="Потенциальные покупатели"
    />

    <BrandRow items={items} />

    <div className={s.textBlock}>
      <p>
        <span> О потенциальных покупателях: </span> Ниже вы видите список всех пользователей,
        которые добавили ваши товары в свою корзину за последние 30 дней, но не оформили заказ в
        течение 3 дней после этого. Вы можете отправить им сообщение, чтобы побудить сделать заказ.
        Отправляя сообщение, вы также можете напрямую установить скидку специально для этого
        пользователя на их первый заказ, это повышает вероятность того, что они совершат покупку.
      </p>
    </div>

    <div className={s.table}>
      <div className={s.header}>
        <Title type="h5">Нет потенциальных покупателей</Title>

        <p className={s.description}>Открытые корзины не найдены.</p>
      </div>
    </div>
  </CommonBrandLayout>
);

export default PotentialBuyersEmpty;
