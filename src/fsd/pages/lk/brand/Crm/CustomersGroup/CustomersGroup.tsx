import { FC, useState } from 'react';

import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../../components';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';

import { columns, data } from '@/fsd/__mocks__/table/crm/group';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { MobileItem } from '../ui/MobileItem';

import s from './CustomersGroup.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Клиенты', href: '/lk/brand/crm' },
  { name: 'Группы клиентов', isActive: true, href: '/lk/brand/crm/group' },
  { name: 'Подписчики', href: '/lk/brand/crm/your-subscribers' },
  { name: 'Приглашения' },
  { name: 'Потенциальные покупатели', href: '/lk/brand/potential-buyers' }
];

const CustomersGroup: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);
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

        <Button preset="thirdly">создать группу клиентов</Button>
      </div>

      <BrandRow items={items} />

      <div className={s.table}>
        {false && (
          <div className={s.head}>
            <InputSearch className={s.input} placeholder="Поиск клиентов" />

            <div className={s.item}>
              <Sort items={[]} title="Статус" className={s.sort} />
            </div>

            <div className={s.item}>
              <Sort items={[]} title="Фильтры" className={s.sort3} />
            </div>

            <div className={s.item}>
              <Sort items={[]} title="Сортировать по" className={s.sort3} />
            </div>
          </div>
        )}

        <SimpleTable
          classNameBodyItem={s.classNameBodyItem}
          classNameHeading={s.headingSimpleTable}
          data={data}
          columns={columns}
        />
      </div>

      <div className={s.mobileTable}>
        <div className={s.inputSearchWrapper}>
          <InputSearch placeholder="Напишите что-нибудь" />
        </div>

        <MobileFilter className={s.filterMobile} onClick={() => setIsMobileFilterOpened(true)} />

        <CommonMobileFilterLayout
          opened={isMobileFilterOpened}
          onClick={() => setIsMobileFilterOpened(false)}
        >
          <MobileFilterDropdownStatus />
        </CommonMobileFilterLayout>

        <MobileItem name="Москва" clients="2 клиента" dataCreate="16 августа 2023 года в 16:16" />
      </div>
    </CommonBrandLayout>
  );
};

export default CustomersGroup;
