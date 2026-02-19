import { FC, useState } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../components';

import { columns, data } from '@/fsd/__mocks__/table/crm/approved';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { MobileItem } from '../CrmAllCustomers/ui/MobileItem';
import s from './CrmCustomerApproved.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Клиенты', isActive: true, href: '/lk/brand/crm' },
  { name: 'Группы клиентов', href: '/lk/brand/crm/group' },
  { name: 'Подписчики', href: '/lk/brand/crm/your-subscribers' },
  { name: 'Приглашения' },
  { name: 'Потенциальные покупатели', href: '/lk/brand/potential-buyers' }
];

export const CrmCustomerApproved: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);
  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.headingRow}>
        <ReturnBackButton
          className={s.returnBackButton}
          href="/lk/brand"
          linkText="Панель приборов"
          heading="Клиенты"
        />

        <Button className="uix-x-button-thirdly">пригласить ритейлеров</Button>
      </div>

      <BrandRow items={items} />

      <div className={s.table}>
        <div className={s.tableHead}>
          <div className={s.headingTable}>
            <div className={s.inputWrapper}>
              <InputSearch className={s.inputSearch} placeholder="Поиск клиентов" />
            </div>

            <Sort items={[]} title="Статус" />

            <Sort items={[]} title="Фильтры" />

            <Sort items={[]} title="Сортировать по " />
          </div>

          <div className={s.subheadingTable}>
            <Text className={s.filterStatus} style="p6">
              Статус: Одобрен
              <CloseIcon />
            </Text>
          </div>
        </div>

        <SimpleTable classNameHeading={s.headingSimpleTable} data={data} columns={columns} />
      </div>

      <div className={s.mobileTable}>
        <div className={s.inputSearchWrapper}>
          <InputSearch placeholder="Напишите что-нибудь" />
        </div>

        <MobileFilter className={s.filterMobile} onClick={() => setIsMobileFilterOpened(true)} />

        <Text className={s.filterStatus} style="p6">
          Статус: Одобрен
          <CloseIcon />
        </Text>

        <CommonMobileFilterLayout
          opened={isMobileFilterOpened}
          onClick={() => setIsMobileFilterOpened(false)}
        >
          <MobileFilterDropdownStatus />

          <MobileFilterDropdownCreateDate />

          <MobileFilterDropdownSortBy />
        </CommonMobileFilterLayout>

        <MobileItem
          buyerName="Бродвей"
          buyerEmail="ceo@themomo.ru"
          buyerImage="/assets/images/example-cetagory.png"
          commission="10%"
          location="г. Москва, РФ"
          statusText="Не опубликован"
          status="awaitPayment"
        />
      </div>
    </CommonBrandLayout>
  );
};
