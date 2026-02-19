import { FC, useState } from 'react';

import { columns, data } from '@/fsd/__mocks__/table/potential-buyers';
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

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { CompleteSteps, ReturnBackButton } from '../components';
import { MobileItem } from './ui/MobileItem';

import s from './PotentialBuyersList.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Клиенты', href: '/lk/brand/crm-all-customers' },
  { name: 'Группы клиентов', href: '/lk/brand/crm/group' },
  { name: 'Подписчики', href: '/lk/brand/crm/your-subscribers' },
  { name: 'Приглашения' },
  { name: 'Потенциальные покупатели', isActive: true, href: '/lk/brand/potential-buyers' }
];

const PotentialBuyersList: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.header}>
        <ReturnBackButton
          className={s.returnBackButton}
          href="/lk/brand"
          linkText="Панель приборов"
          heading="Потенциальные покупатели"
        />
      </div>

      <BrandRow items={items} />

      <div className={s.aboutPotentialBuyers}>
        <p className={s.text}>
          <span> О потенциальных покупателях:</span> Ниже вы видите список всех розничных продавцов,
          которые добавили ваши товары в свою корзину за последние 30 дней, но не выполнили этот
          заказ в течение 3 дней после этого. Вы можете отправить этим потенциальным покупателям
          сообщение, чтобы побудить их сделать заказ. Отправляя сообщение, вы также можете напрямую
          установить скидку специально для этого продавца на их первый заказ, это повышает
          вероятность того, что они совершат покупку.
        </p>
      </div>

      <div className={s.table}>
        <div className={s.head}>
          <InputSearch
            classNamelabel={s.inputLabel}
            className={s.input}
            placeholder="Поиск покупателей"
          />

          <div className={s.item}>
            <Sort items={[]} title="Создано в" className={s.sort} />
          </div>
        </div>

        <SimpleTable
          classNameBodyItem={s.bodyItemSimpleTable}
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

        <div className={s.mobile}>
          <MobileItem
            image="/assets/images/example-cetagory.png"
            name="Бродвей"
            shop="Магазин одежды и обуви"
            showcase="OOO «ЯР. МАРКА»"
            amountOfOrders={3000}
          />

          <MobilePagination />
        </div>
      </div>
    </CommonBrandLayout>
  );
};

export default PotentialBuyersList;
