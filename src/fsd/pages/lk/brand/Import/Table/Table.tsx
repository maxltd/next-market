import Link from 'next/link';
import { FC, useState } from 'react';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy,
  MobileFilterDropdownType
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { ExportModal } from '@/fsd/shared/ui/Modal/ExportModal/ExportModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../../components';
import { CompleteSteps } from '../../components/CompleteSteps';
import { DropDownPlate } from '../DropDownPlate/DropDownPlate';

import s from './Table.module.scss';

export const Table: FC = () => {
  const [filters, setFilters] = useState({
    type: false,
    createDate: false
  });
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [isMobileFiltersOpened, setIsMobileFiltersOpened] = useState(false);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.header}>
        <ReturnBackButton href="/lk/brand" linkText="Панель приборов" heading="Импорт" />

        <Button onClick={() => setOpenModal(true)} preset="thirdly" className="thirdly-special">
          Экспорт
        </Button>
      </div>

      <ExportModal opened={openModal} onClose={() => setOpenModal(false)} />

      <div className={s.links}>
        <Link className={`${s.link} `} href="/lk/brand/products/import">
          <Title type="h6">Импорт</Title>
        </Link>

        <Link className={`${s.link} ${s.active}`} href="/lk/brand/import">
          <Title type="h6">Экспорт</Title>
        </Link>
      </div>

      <MobileFilter onClick={() => setIsMobileFiltersOpened(true)} />

      <CommonMobileFilterLayout
        opened={isMobileFiltersOpened}
        onClick={() => setIsMobileFiltersOpened(false)}
      >
        <MobileFilterDropdownType />

        <MobileFilterDropdownSortBy />

        <MobileFilterDropdownCreateDate />
      </CommonMobileFilterLayout>

      <div className={s.table}>
        {false && (
          <div className={s.head}>
            <div className={s.inputWrapper}>
              <InputSearch className={s.input} placeholder="Поиск заказов" />
            </div>

            <div className={s.item}>
              <Sort
                openPlate={filters.type}
                setOpenPlate={() =>
                  setFilters({
                    ...filters,
                    type: !filters.type
                  })
                }
                items={[
                  { name: 'Избранные' },
                  { name: 'Популярные' },
                  { name: 'Добавлены недавно' },
                  { name: 'Добавлены давно' }
                ]}
                title="Тип"
                className={s.sort}
              />
            </div>

            <div className={s.item}>
              <Sort
                openPlate={filters.createDate}
                setOpenPlate={() =>
                  setFilters({
                    ...filters,
                    createDate: !filters.createDate
                  })
                }
                items={[]}
                title="Создан в"
                className={s.sort2}
              />

              {filters.createDate ? <DropDownPlate /> : null}
            </div>

            <div className={s.item}>
              <Sort items={[]} title="Сортировать по" className={s.sort3} />
            </div>
          </div>
        )}

        <div className={s.subhead}>
          <div className={s.checkbox}>
            <Checkbox />
          </div>

          <div className={`${s.item} ${s.first}`}>
            <Text>Экспорт</Text>
          </div>

          <div className={`${s.item}`}>
            <Text>Пользователь</Text>
          </div>

          <div className={`${s.item}`}>
            <Text>Формат</Text>
          </div>

          <div className={`${s.item}`}>
            <Text>Общее кол-во</Text>
          </div>

          <div className={`${s.item} ${s.created}`}>
            <Text>Создан в</Text>
          </div>

          <div className={`${s.item}`}>
            <Text>Положение дел</Text>
          </div>
        </div>

        <div className={s.content}>
          <Text className={s.text}>Пусто</Text>

          {false && (
            <div className={s.pagination}>
              <div className={s.pages}>
                <ArrowDownIcon className={s.icon} />

                <p className={s.active}>1</p>

                {/* <p className={s.page}>2</p>
                <p className={s.page}>3</p> */}
                <ArrowDownIcon className={s.icon2} />
              </div>
            </div>
          )}
        </div>
      </div>
    </CommonBrandLayout>
  );
};
