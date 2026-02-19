import { FC, useState } from 'react';

import { ReviewsEmptyOptions } from '@/fsd/__mocks__/ReviewsEmptyOptions';
import { ComponentColumns, data } from '@/fsd/__mocks__/table/reviews';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { MobilePagination } from '@/fsd/shared/ui/MobilePagination/MobilePagination';
import { ResponseModal } from '@/fsd/shared/ui/Modal/ResponseModal/ResponseModal';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';

import { CompleteSteps, ReturnBackButton } from '../../components';
import { MobileItem } from '../ui/MobileItem';

import s from './BrandReviewsPage.module.scss';

export const BrandReviewsPage: FC = () => {
  const { columns, isResponseModalVisible, setIsResponseModalVisible } = ComponentColumns();
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.heading}>
        <ReturnBackButton linkText="Главная" heading="Отзывы" href="#" />

        <SelectUI
          classNameControl={s.select}
          classNameOption={s.option}
          classNameMenu={s.menu}
          classNameisSelectedOption={s.isSelectedOption}
          options={ReviewsEmptyOptions}
          placeholder="Выберите компанию"
        />
      </div>

      <div className={s.table}>
        {false && (
          <div className={s.headingTable}>
            <div className={s.inputWrapper}>
              <InputSearch className={s.inputSearch} placeholder="Поиск клиентов" />
            </div>

            <Sort items={[]} title="Дата" />

            <Sort items={[]} title="Статус" />

            <Sort items={[]} title="Оценка" />

            <Sort items={[]} title="Сортировать по " />
          </div>
        )}

        <SimpleTable data={data} columns={columns} />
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
          date="12 сент. 2023"
          client="Варнава"
          grade="4,5"
          reviewText="Текст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзываТекст отзыва"
        />

        <MobilePagination />
      </div>

      <ResponseModal
        opened={isResponseModalVisible}
        onClose={() => setIsResponseModalVisible(false)}
      />
    </CommonBrandLayout>
  );
};
