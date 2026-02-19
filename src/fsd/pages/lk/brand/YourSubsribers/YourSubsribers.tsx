import { FC, useState } from 'react';

import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../components';

import { columns, data } from '@/fsd/__mocks__/table/crm/yourSubscribers';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import s from './YourSubsrribers.module.scss';
import { MobileItem } from './ui/MobileItem';

const items: IBrandRowItem[] = [
  { name: 'Клиенты', href: '/lk/brand/crm' },
  { name: 'Группы клиентов', href: '/lk/brand/crm/groups' },
  { name: 'Подписчики', isActive: true, href: '/lk/brand/crm/your-subscribers' },
  { name: 'Приглашения' },
  { name: 'Потенциальные покупатели', href: '/lk/brand/potential-buyers' }
];

export const YourSubsribers: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);
  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand"
        linkText="Панель приборов"
        heading="Ваши подписчики"
      />

      <BrandRow items={items} />

      <div className={s.table}>
        {false && (
          <div className={s.box}>
            <InputSearch placeholder="Поиск скидок" />

            <Sort className={s.sort} items={[]} title="Создано в" />

            <Sort className={s.sort} items={[]} title="Сортировать по " />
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

        <MobileItem
          buyerName="Бродвей"
          buyerEmail="ceo@themomo.ru"
          showcase="OOO «ЯР. МАРКА»"
          amountOfOrders="98 000 руб"
          subscribedData="16 августа 2023 года в 16:16"
        />
      </div>
    </CommonBrandLayout>
  );
};
