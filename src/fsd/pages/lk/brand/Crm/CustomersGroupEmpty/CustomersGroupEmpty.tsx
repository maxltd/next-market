import { FC, useState } from 'react';

import { ForAddingСlientsModal } from '@/fsd/shared/ui/Modal/ForAddingСlientsModal/ForAddingСlientsModal';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps } from '../../components/CompleteSteps';
import { ReturnBackButton } from '../../components/ReturnBackButton/ReturnBackButton';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import s from './CustomersGroupEmpty.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Клиенты', href: '/lk/brand/crm' },
  { name: 'Группы клиентов', isActive: true, href: '/lk/brand/crm/group' },
  { name: 'Подписчики', href: '/lk/brand/crm/your-subscribers' },
  { name: 'Приглашения' },
  { name: 'Потенциальные покупатели', href: '/lk/brand/potential-buyers' }
];

const CustomersGroupEmpty: FC = () => {
  const [opened, setOpened] = useState<boolean>(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.header}>
        <ReturnBackButton
          className={s.returnBackButton}
          href="/lk/brand"
          linkText="Панель приборов"
          heading="Москва"
        />

        <Button onClick={() => setOpened(true)} preset="thirdly">
          Создать группу
        </Button>
      </div>

      <BrandRow items={items} />

      <div className={s.table}>
        <div className={s.tableContent}>
          <p>В группе еще нет клиентов</p>

          <Button onClick={() => setOpened(true)} preset="thirdly">
            Создать группу
          </Button>
        </div>
      </div>

      <ForAddingСlientsModal opened={opened} onClose={() => setOpened(false)} />
    </CommonBrandLayout>
  );
};

export default CustomersGroupEmpty;
