import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../components';

import s from './BrandOrdersEmpty.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Все', isActive: true },
  { name: 'Ожидают подтверждения' },
  { name: 'Ожидают выполнения' },
  { name: 'Требуют внимания' },
  { name: 'Требуют оплаты' }
];

export const BrandOrdersEmpty: FC = () => (
  <CommonBrandLayout>
    <CompleteSteps withRow />

    <div className={s.flex}>
      <ReturnBackButton linkText="Главная" heading="Заказы" />

      <div className={s.btns}>
        <Button preset="secondary">ЭКСПОРТ</Button>

        <Button preset="thirdly">СОЗДАТЬ ЗАКАЗ</Button>
      </div>
    </div>

    <BrandRow items={items} />

    <div className={s.table}>
      <div className={s.box}>
        <Title className={s.title} type="h5">
          Нет заказов
        </Title>

        <Text>Вы еще не получили ни одного заказа.</Text>
      </div>
    </div>
  </CommonBrandLayout>
);
