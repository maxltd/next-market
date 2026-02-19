import { FC, useMemo, useState } from 'react';

import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple, TTDropdownSimpleOption } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { CaretDownFilledIcon } from '@/uix/icons/CaretDownFilledIcon';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownOptionalFilters.module.scss';

interface IProps {
  // controllers: TFormControllers;
  showcases: IShowcaseOwnedItem[];
}

export const MobileFilterDropdownOptionalFilters: FC<IProps> = ({
  /* controllers, */ showcases
}) => {
  const allFilters = useMemo(
    () => ({
      isOrdered: false,
      isHasName: false,
      isBestseller: false,
      sortByCount: false,
      isHasRetailPrice: false,
      isHasCategory: false,
      isHasShowcase: false,
      isHasArticle: false
    }),
    []
  );

  const [filters, setFilters] = useState(allFilters);

  const showcasesOptions = useMemo(
    () =>
      showcases.map<TTDropdownSimpleOption>((s) => ({ label: s.shop_name || s.id, value: s.id })),
    [showcases]
  );

  return (
    <MobileFilterDropdown filterName="Дополнительные фильтры">
      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isOrdered: !filters.isOrdered })}
        >
          <p>Заказано</p>

          <CaretDownFilledIcon className={!!filters.isOrdered ? s.iconActive : ''} />
        </div>

        {!!filters.isOrdered && (
          <div className={s.btns}>
            <Button preset="secondarySm">ДА</Button>

            <Button preset="secondarySm">НЕТ</Button>
          </div>
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isHasName: !filters.isHasName })}
        >
          <p>НАЗВАНИЕ</p>

          <CaretDownFilledIcon className={!!filters.isHasName ? s.iconActive : ''} />
        </div>

        {!!filters.isHasName && (
          <>
            <DropdownSimple
              preset="default"
              placeholder="Равно"
              options={[
                { label: 'Равно', value: 'равно' },
                { label: 'Не равно', value: 'не равно' },
                { label: 'Меньше чем', value: 'меньше чем' },
                { label: 'Больше чем', value: 'больше чем' },
                { label: 'Меньше или равно', value: 'меньше или равно' }
              ]}
            />

            <SmartTextField preset="input" className={s.textfield} />
          </>
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isBestseller: !filters.isBestseller })}
        >
          <p>Бестселлер</p>

          <CaretDownFilledIcon className={!!filters.isBestseller ? s.iconActive : ''} />
        </div>

        {!!filters.isBestseller && (
          <div className={s.btns}>
            <Button preset="secondarySm">ДА</Button>

            <Button preset="secondarySm">НЕТ</Button>
          </div>
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, sortByCount: !filters.sortByCount })}
        >
          <p>Количество</p>

          <CaretDownFilledIcon className={!!filters.sortByCount ? s.iconActive : ''} />
        </div>

        {!!filters.sortByCount && (
          <>
            <DropdownSimple
              preset="default"
              placeholder="Равно"
              options={[
                { label: 'Равно', value: 'равно' },
                { label: 'Не равно', value: 'не равно' },
                { label: 'Меньше чем', value: 'меньше чем' },
                { label: 'Больше чем', value: 'больше чем' },
                { label: 'Меньше или равно', value: 'меньше или равно' }
              ]}
            />

            <SmartTextField preset="input" className={s.textfield} />
          </>
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isHasRetailPrice: !filters.isHasRetailPrice })}
        >
          <p>Рекомендуемая розничная цена</p>

          <CaretDownFilledIcon className={!!filters.isHasRetailPrice ? s.iconActive : ''} />
        </div>

        {!!filters.isHasRetailPrice && (
          <>
            <DropdownSimple
              preset="default"
              placeholder="Равно"
              options={[
                { label: 'Равно', value: 'равно' },
                { label: 'Не равно', value: 'не равно' },
                { label: 'Меньше чем', value: 'меньше чем' },
                { label: 'Больше чем', value: 'больше чем' },
                { label: 'Меньше или равно', value: 'меньше или равно' }
              ]}
            />

            <SmartTextField preset="input" className={s.textfield} />
          </>
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isHasCategory: !filters.isHasCategory })}
        >
          <p>Категория</p>

          <CaretDownFilledIcon className={!!filters.isHasCategory ? s.iconActive : ''} />
        </div>

        {!!filters.isHasCategory && (
          <div className={s.btnsCategory}>
            <Button preset="secondarySm">Все категории</Button>

            <Button preset="secondarySm">только из БД</Button>
          </div>
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isHasShowcase: !filters.isHasShowcase })}
        >
          <p>Витрина</p>

          <CaretDownFilledIcon className={!!filters.isHasShowcase ? s.iconActive : ''} />
        </div>

        {!!filters.isHasShowcase && (
          <DropdownSimple
            preset="default"
            placeholder="Выберите витрину"
            // controller={controllers.showcase_id}
            options={showcasesOptions}
          />
        )}
      </div>

      <div className={s.item}>
        <div
          className={s.row}
          onClick={() => setFilters({ ...filters, isHasArticle: !filters.isHasArticle })}
        >
          <p>Артикул</p>

          <CaretDownFilledIcon className={!!filters.isHasArticle ? s.iconActive : ''} />
        </div>

        {!!filters.isHasArticle && (
          <>
            <DropdownSimple
              preset="default"
              placeholder="Равно"
              options={[
                { label: 'Равно', value: 'равно' },
                { label: 'Не равно', value: 'не равно' },
                { label: 'Меньше чем', value: 'меньше чем' },
                { label: 'Больше чем', value: 'больше чем' },
                { label: 'Меньше или равно', value: 'меньше или равно' }
              ]}
            />

            <SmartTextField preset="input" className={s.textfield} />
          </>
        )}
      </div>
    </MobileFilterDropdown>
  );
};
