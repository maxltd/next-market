import { FC, useState } from 'react';

import { columns, data } from '@/fsd/__mocks__/table/discounts/index.mock';
import { ButtonPaginationCountItem } from '@/fsd/shared/ui/ButtonPaginationCountItem/ButtonPaginationCountItem';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import { MobileFilterDropdownSortBy } from '@/fsd/shared/ui/MobileFilterDropdown';
import { PaginationPagesDesktop } from '@/fsd/shared/ui/PaginationPagesDesktop/PaginationPagesDesktop';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../components';
import { MobileCustomerCard } from './ui/MobileCustomerCard/MobileCustomerCard';

import s from './CustomerDiscounts.module.scss';

const CustomerDiscounts: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);
  const [currentState, setCurrentState] = useState(0);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.headingRow}>
        <ReturnBackButton
          className={s.returnBackButton}
          href="/lk/brand"
          linkText="Панель приборов"
          heading="Скидки заказчикам"
        />

        <Button preset="thirdlyLink" href="/lk/brand/discounts/new" disabled>
          СКИДКА ПРИ НОВОМ ЗАКАЗЕ
        </Button>
      </div>

      <div className={s.textBlock}>
        <p>
          Скидки на заказы позволяют стимулировать ваших партнеров к размещению больших заказов.
          Речь идет о скидке, которая будет применяться к заказу покупателя, если он достиг
          определенной суммы. Вы можете указать минимальное значение стоимости заказа, при
          достижении которого процентная скидка будет применяться ко всему заказу, оформляемому у
          вас розничным покупателем.
        </p>

        <p>
          Вы можете установить несколько скидок на заказ, чтобы у покупателей всегда был стимул
          разместить еще больший заказ. Также можно установить скидки на заказы для определенных
          групп покупателей или на определенный период времени. На витрине магазина скидка на заказ
          будет хорошо видна, что позволит посетителям понять, какие преимущества он получает при
          той или иной сумме заказа.
        </p>

        <p>PS: Скидка на заказ будет рассчитываться по оптовым ценам и после других скидок</p>
      </div>

      <div className={s.tableHead}>
        {false && (
          <div className={s.headingTable}>
            <div className={s.inputWrapper}>
              <InputSearch className={s.inputSearch} placeholder="Поиск клиентов" />
            </div>

            <Sort className={s.sort} items={[]} title="Фильтры" />

            <Sort className={s.sort} items={[]} title="Сортировать по " />
          </div>
        )}

        <SimpleTable
          classNameBodyItem={s.bodyItemSimpleTable}
          classNameHeading={s.headingSimpleTable}
          data={data}
          columns={columns}
        />
      </div>

      <MobileFilter className={s.filterMobile} onClick={() => setIsMobileFilterOpened(true)} />

      <CommonMobileFilterLayout
        opened={isMobileFilterOpened}
        onClick={() => setIsMobileFilterOpened(false)}
      >
        <MobileFilterDropdownSortBy />
      </CommonMobileFilterLayout>

      <div className={s.mobileCards}>
        <MobileCustomerCard
          name="Имя"
          discount={10}
          minOrderPrice={7000}
          clientGroups="Существующие розничные продавцы"
          status="active"
        />
      </div>

      <div className={s.mobileFooter}>
        <PaginationPagesDesktop />

        <ButtonPaginationCountItem
          buttonCurrentState={currentState}
          on10Click={() => setCurrentState(0)}
          on100Click={() => setCurrentState(1)}
          on250Click={() => setCurrentState(2)}
        />
      </div>
    </CommonBrandLayout>
  );
};

export default CustomerDiscounts;
