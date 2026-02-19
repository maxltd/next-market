import { FC, useState } from 'react';

import { columns, data } from '@/fsd/__mocks__/table/advertising';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../components';
import { MobileItem } from './ui/MobileItem';

import s from './AdvertisingList.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Создать кампанию', href: '/lk/brand/advertising/select-recipients' },
  { name: 'Прошлые кампании', isActive: true, href: '/lk/brand/advertising' }
];

export const AdvertisingList: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.headingRow}>
        <ReturnBackButton
          className={s.returnBackButton}
          href="/lk/brand"
          linkText="Панель приборов"
          heading="Рекламные кампании"
        />
      </div>

      <BrandRow items={items} />

      <div className={s.header}>
        <Title type="h5">Отправленные кампании</Title>

        <p>Здесь вы можете просмотреть все кампании, которые вы отправили на данный момент.</p>

        <p>&nbsp;</p>
      </div>

      <div className={s.table}>
        {false && (
          <div className={s.tableHead}>
            <div className={s.headingTable}>
              <div className={s.inputWrapper}>
                <InputSearch className={s.inputSearch} placeholder="Поиск клиентов" />
              </div>

              <Sort className={s.sort} items={[]} title="Фильтры" />

              <Sort className={s.sort} items={[]} title="Сортировать по " />
            </div>
          </div>
        )}

        <SimpleTable classNameHeading={s.headingSimpleTable} data={data} columns={columns} />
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

          <MobileFilterDropdownCreateDate />

          <MobileFilterDropdownSortBy />
        </CommonMobileFilterLayout>

        {false && (
          <MobileItem
            date="15 августа 2023"
            messagesSent={0}
            messagesRead="0%"
            conversion="0%"
            statusText="Полный"
            status="delivered"
          />
        )}
      </div>
    </CommonBrandLayout>
  );
};
