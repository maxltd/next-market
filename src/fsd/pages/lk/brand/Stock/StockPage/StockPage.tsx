import { FC, useState } from 'react';

import { ColumnsComponent, data } from '@/fsd/__mocks__/table/stock';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { MobilePagination } from '@/fsd/shared/ui/MobilePagination/MobilePagination';
import { PayDetailsModal } from '@/fsd/shared/ui/Modal/PayDetailsModal/PayDetailsModal';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../../components';
import { MobileItem } from '../ui/MobileItem';

import s from './StockPage.module.scss';

const items: IBrandRowItem[] = [{ name: 'Все', isActive: true }, { name: 'Нет в наличии' }];

export const StockPage: FC = () => {
  const { active, columns, handleClick } = ColumnsComponent();
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand"
        linkText="Панель приборов"
        heading="Склад"
      />

      <BrandRow items={items} />

      <div className={s.table}>
        <div className={s.box}>
          <div className={s.inputWrapper}>
            <InputSearch className={s.input} placeholder="Поиск заказов" />
          </div>

          <Sort className={s.sort} items={[]} title="Цена" />

          <Sort items={[]} title="Опубликовано" />

          <Sort className={s.sortItem} items={[]} title="Дополнительные фильтры" />

          <Sort items={[]} title="Сортировать по " />
        </div>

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

          <MobileFilterDropdownCreateDate />

          <MobileFilterDropdownSortBy />
        </CommonMobileFilterLayout>

        <MobileItem
          productImage="/assets/images/example-cetagory.png"
          productName="Духи №16 - Шафран и Амбра "
          description="Название по дефолту"
          vendorСode="327255791981"
          solution="Продолжать продажи"
          inStock="100"
          reserved="0,00"
          price="0,00"
        />

        <MobilePagination />
      </div>

      <PayDetailsModal opened={active} onClose={handleClick} />
    </CommonBrandLayout>
  );
};
