import { FC, useState } from 'react';

import { columns, data } from '@/fsd/__mocks__/table/invite';
import { InputSearch } from '@/fsd/pages/categories/CategoryPage/InputSearch/InputSearch';
import { AlertCircleIcon } from '@/fsd/shared/assets/icons/AlertCircleIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { MobilePagination } from '@/fsd/shared/ui/MobilePagination/MobilePagination';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { ReturnBackButton } from '../components';
import { MobileItem } from './ui/MobileItem';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { SimplePagination } from '@/fsd/shared/ui/SimplePagination';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import s from './InviteRetailersLinkList.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Пригласите розничных продавцов', href: '/lk/brand/referrals/invite-system' },
  { name: 'Приглашения', isActive: true, href: '/lk/brand/referrals' }
];

export const InviteRetailersLinkList: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  return (
    <CommonBrandLayout classNameChildren={s.commonBrandLayout}>
      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand"
        linkText="Панель приборов"
        heading="Приглашения"
      />

      <BrandRow items={items} />

      <Box classNameBoxContent={s.classNameBoxContent} className={s.box}>
        <div className={s.boxContent}>
          <div className={s.boxWrapper}>
            <div className={s.boxItem}>
              <div className={s.textContent}>
                <Text>Всего отправлено</Text>

                <AlertCircleIcon />
              </div>

              <p className={s.step}>0</p>
            </div>

            <div className={s.boxItem}>
              <div className={s.textContent}>
                <Text>Были на платформе</Text>

                <AlertCircleIcon />
              </div>

              <p className={s.step}>0</p>
            </div>
          </div>

          <div className={s.boxWrapper}>
            <div className={s.boxItem}>
              <div className={s.textContent}>
                <Text>Зарегистрировались</Text>

                <AlertCircleIcon />
              </div>

              <p className={s.step}>0 (0,00)%</p>
            </div>

            <div className={s.boxItem}>
              <div className={s.textContent}>
                <Text>Не доставлено</Text>

                <AlertCircleIcon />
              </div>

              <p className={s.step}>0</p>
            </div>
          </div>

          <div className={s.boxWrapper}>
            <div className={s.boxItem}>
              <div className={s.textContent}>
                <Text>Повторы</Text>

                <AlertCircleIcon />
              </div>

              <p className={s.step}>0</p>
            </div>

            <div className={s.boxItem}>
              <div className={s.textContent}>
                <Text>В процессе</Text>

                <AlertCircleIcon />
              </div>

              <p className={s.step}>0</p>
            </div>
          </div>
        </div>
      </Box>

      <div className={s.table}>
        <div className={s.headingTable}>
          <div className={s.inputWrapper}>
            <InputSearch placeholder="Поиск клиентов" />
          </div>

          <DropdownSimple
            preset="default"
            type="colored"
            options={[
              { value: '1', label: 'Активен' },
              { value: '2', label: 'Не активен' }
            ]}
            placeholder="Статус"
          />

          <DropdownSimple
            preset="default"
            type="colored"
            options={[
              { value: '1', label: 'Активен' },
              { value: '2', label: 'Не активен' }
            ]}
            placeholder="Сортировать по"
          />
        </div>

        <SimpleTable
          classNameBodyItem={s.classNameBodyItem}
          classNameHeading={s.headingSimpleTable}
          data={data}
          columns={columns}
        />

        <SimplePagination className={s.paginationContainer} />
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
          date="15 августа 2023"
          email="ceo@themomo.ru"
          status={EOrderStatus.AWAITING_CONFIRMATION}
        />

        <MobilePagination />
      </div>
    </CommonBrandLayout>
  );
};
