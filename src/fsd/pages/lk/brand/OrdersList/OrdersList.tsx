import { FC, useState } from 'react';

import { columnsOrders, dataOrders } from '@/fsd/__mocks__/table/orders';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { ExportModal } from '@/fsd/shared/ui/Modal/ExportModal/ExportModal';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { Filters } from '@/fsd/widgets/Filters';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';

import type { IBrandRowItem } from '../../components/BrandRow';
import { BrandRow } from '../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../components';
import { MobileItem } from './ui/MobileItem';

import s from './OrdersList.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Все', isActive: true },
  { name: 'Ожидают подтверждения' },
  { name: 'Ожидают выполнения' },
  { name: 'Требуют внимания' },
  { name: 'Требуют оплаты' }
];

const OrdersList: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);
  const [isExportModalOpened, setIsExportModalOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.headingRow}>
        <ReturnBackButton linkText="Главная" heading="Заказы" />

        <div className={s.wrapper}>
          <Button preset="secondary" onClick={() => setIsExportModalOpened(true)} disabled>
            Экспорт
          </Button>

          <Button preset="thirdly" disabled>
            создать заказ
          </Button>
        </div>
      </div>

      <BrandRow items={items} />

      <div className={s.tableWrapper}>
        <Filters />

        <SimpleTable data={dataOrders} columns={columnsOrders} />
      </div>

      <div className={s.inputSearchWrapper}>
        <InputSearch placeholder="Напишите что-нибудь" />
      </div>

      <MobileFilter className={s.filterMobile} onClick={() => setIsMobileFilterOpened(true)} />

      <ExportModal onClose={() => setIsExportModalOpened(false)} opened={isExportModalOpened} />

      <CommonMobileFilterLayout
        opened={isMobileFilterOpened}
        onClick={() => setIsMobileFilterOpened(false)}
      >
        <MobileFilterDropdownStatus />

        <MobileFilterDropdownCreateDate />

        <MobileFilterDropdownSortBy />
      </CommonMobileFilterLayout>

      <MobileItem />
    </CommonBrandLayout>
  );
};

export default OrdersList;
