import { FC, useState } from 'react';

import { columns, data } from '@/fsd/__mocks__/table/wholesale';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { MobilePagination } from '@/fsd/shared/ui/MobilePagination/MobilePagination';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../components';
import { MobileItem } from './ui/MobileItem';

import s from './WholesalePricesDiscounts.module.scss';

const WholesalePricesDiscounts: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.headingRow}>
        <ReturnBackButton
          className={s.returnBackButton}
          linkText="Панель приборов"
          href="/lk/brand"
          heading="Оптовые цены и скидки"
        />

        <div className={s.wrapper}>
          <Button preset="thirdlyLink" href="/lk/brand/wholesale/new" disabled>
            НОВАЯ ОПТОВАЯ ЦЕНА
          </Button>

          <Button preset="thirdlyLink" href="/lk/brand/wholesale/new" disabled>
            НОВАЯ СКИДКА
          </Button>
        </div>
      </div>

      <div className={s.table}>
        {false && (
          <div className={s.tableHead}>
            <div className={s.headingTable}>
              <div className={s.inputWrapper}>
                <InputSearch
                  classNamelabel={s.inputSearchlabel}
                  className={s.inputSearch}
                  placeholder="Поиск клиентов"
                />
              </div>

              <Sort className={s.sort} items={[]} title="Фильтры" />

              <Sort className={s.sort} items={[]} title="Сортировать по" />
            </div>
          </div>
        )}

        <SimpleTable classNameHeading={s.simpleTableHeading} data={data} columns={columns} />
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

        <MobileItem
          name="Название 1"
          discount="10%"
          minimalAmount="От 27 штук"
          type="Все продукты"
          clientGroups="Последователи"
          statusText="Активный"
          status="delivered"
        />

        <MobilePagination />
      </div>
    </CommonBrandLayout>
  );
};
export default WholesalePricesDiscounts;
