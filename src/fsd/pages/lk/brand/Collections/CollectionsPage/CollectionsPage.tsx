import Image from 'next/image';
import { FC, useState } from 'react';

import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { CaretDownFilledIcon } from '@/fsd/shared/assets/icons/CaretDownFilledIcon';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { BASE_URL } from '@/fsd/shared/configs/domains';
import { Checkbox } from '@/fsd/shared/ui';
import { Box } from '@/fsd/shared/ui/Box';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownOptionalFilters,
  MobileFilterDropdownPrice,
  MobileFilterDropdownPublish,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../../components';
import {
  CollectionMobileProduct,
  ICollectionParameters
} from '../ui/CollectionMobileProduct/CollectionMobileProduct';

import s from './CollectionsPage.module.scss';

const items: ICollectionParameters[] = [
  //   {
  //     collectionName: 'Новая коллекция название в две строчки например',
  //     showcaseName: 'Название витрины',
  //     dateOfCreate: '12 сентября 2023'
  //   },
  //   {
  //     collectionName: 'Новая коллекция название в две строчки например',
  //     showcaseName: 'Название витрины',
  //     dateOfCreate: '12 сентября 2023'
  //   }
];

export const CollectionsPage: FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  const { data: showcasesData } = useGetShowcasesQuery();
  const showcases = showcasesData ? showcasesData.data : [];

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.heading}>
        <ReturnBackButton linkText="Панель приборов" heading="Коллекции" href="/lk/brand/" />

        <div className={s.item}>
          <div className={s.inputWrapperSearch}>
            <InputSearch className={s.inputSearch} placeholder="Напишите что-нибудь" />
          </div>

          <MobileFilter onClick={() => setIsOpened(!isOpened)} />

          <Button preset="thirdlyLink" href="/lk/brand/collections/new" disabled>
            ДОБАВИТЬ КОЛЛЕКЦИЮ
          </Button>
        </div>
      </div>

      {Boolean(items.length) ? (
        <>
          <div className={s.headingTable}>
            <div className={s.inputWrapper}>
              <InputSearch className={s.inputSearch} placeholder="Поиск клиентов" />
            </div>

            <div className={s.headingRow}>
              <Sort items={[]} title="Цена" className={s.price} />

              <Sort items={[]} title="Опубликовано" className={s.published} />

              <Sort className={s.sortItem} items={[]} title="Дополнительные фильтры" />

              <Sort items={[]} title="Сортировать по " className={s.sorted} />
            </div>
          </div>

          <table className={s.table}>
            <thead>
              <tr>
                <th className={s.tax}>
                  <div>
                    <Checkbox size="sm" /> Название
                  </div>
                </th>

                <th>
                  <p>Расположение</p>
                </th>

                <th className={s.tax}>
                  <p>Создан</p>
                </th>

                <th></th>

                <th></th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  <div className={s.flex}>
                    <Checkbox size="sm" />

                    <Image
                      className={s.image}
                      src={`${BASE_URL}/assets/images/temp-img-brand.png`}
                      alt="category-image"
                      width={40}
                      height={40}
                    />

                    <p className={s.text}>Новая коллекции</p>
                  </div>
                </td>

                <td>
                  <p>Название витрины</p>
                </td>

                <td>
                  <p>12 сен. 2023</p>
                </td>

                <td></td>

                <td className={s.btnTD}>
                  <Button className="uix-x-button-secondary uix-x-button-size-m">Изменить</Button>
                </td>
              </tr>
            </tbody>
          </table>

          <div className={s.paginationWrapper}>
            <div />

            <div className={s.pagination}>
              <ChevronLeftIcon />

              <p>1</p>

              <ChevronLeftIcon className={s.right} />
            </div>

            <Button preset="secondary" className="uix-x-button-size-m">
              10 НА СТРАНИЦЕ <CaretDownFilledIcon className={s.iconMain} />
            </Button>
          </div>

          <CollectionMobileProduct items={items} />
        </>
      ) : (
        <Box className={s.box}>
          <p className={s.description}>
            С помощью «Коллекции» вы можете группировать товары по своему усмотрению. Вы можете
            показать их как коллекции на витрине вашего магазина, например «Летняя коллекция» или
            «Подарки на день рождения».
          </p>

          <Button preset="thirdlyLink" href="/lk/brand/collections/new" disabled>
            ДОБАВИТЬ КОЛЛЕКЦИЮ
          </Button>
        </Box>
      )}

      <CommonMobileFilterLayout opened={isOpened} onClick={() => setIsOpened(!isOpened)}>
        <MobileFilterDropdownPrice />

        <MobileFilterDropdownPublish />

        <MobileFilterDropdownSortBy />

        <MobileFilterDropdownOptionalFilters showcases={showcases} />
      </CommonMobileFilterLayout>
    </CommonBrandLayout>
  );
};
