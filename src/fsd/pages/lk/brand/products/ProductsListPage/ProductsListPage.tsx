import { plainToInstance } from 'class-transformer';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useMemo, useState } from 'react';

import { LoadPageOptions } from '@/fsd/__mocks__/LoadPageOptions';
import { profilePageoptions } from '@/fsd/__mocks__/profilePageoptions';
import { ISortedItems } from '@/fsd/__mocks__/sortItems';
import { ProductOwnedClass } from '@/fsd/entities/products/model/product-owned.class';
import { useGetProductsQuery } from '@/fsd/entities/products/store/products-owned';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { CaretDownFilledIcon } from '@/fsd/shared/assets/icons/CaretDownFilledIcon';
import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { StarEmptyIcon } from '@/fsd/shared/assets/icons/StarEmptyIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Sort, SortDropDownItem } from '@/fsd/shared/ui/Filters/Sort';
import { Input } from '@/fsd/shared/ui/Input';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownOptionalFilters,
  MobileFilterDropdownPrice,
  MobileFilterDropdownPublish,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { SimplePagination } from '@/fsd/shared/ui/SimplePagination';
import { SimpleTable } from '@/fsd/shared/ui/SimpleTable';
import { StatusDepProd } from '@/fsd/shared/ui/Status';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { StatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';
import { CardEmptyState } from '@/uix/widgets/cards';

import { ReturnBackButton } from '../../components';
import { CompleteSteps } from '../../components/CompleteSteps';
import { RedactButton } from './components/RedactButton/RedactButton';

import s from './ProductsListPage.module.scss';

const sortItems: ISortedItems[] = [
  { name: 'Избранные' },
  { name: 'Популярные' },
  { name: 'Добавлены недавно' },
  { name: 'Добавлены давно' }
];

type TFilters = {
  [key: string]: boolean;
};

interface IProps {
  mode: 'all' | 'published' | 'not-published' | 'sold-out' | 'bestsellers' | 'ordered';
}

const columnsProductsTable = [
  {
    header: ' ',
    accessorKey: 'state',
    cell: () =>
      false && (
        <div className={s.productRow}>
          <Checkbox size="sm" />

          <StarEmptyIcon />
        </div>
      )
  },

  {
    header: 'Название',
    accessorKey: 'product',
    cell: ({ row }: { row: { original: ProductOwnedClass } }) => (
      <div className={s.productRow}>
        <Image src={row.original.getMainPhotoUrl()} alt="" width={40} height={40} />

        <Link href={row.original.getFormLink()}>{row.original.title}</Link>
      </div>
    )
  },

  {
    header: 'Витрина',
    accessorKey: 'showcase',
    cell: ({ row }: { row: { original: ProductOwnedClass } }) => (
      <div>{row.original.getShowcaseName()}</div>
    )
  },
  {
    header: 'Кол-во',
    accessorKey: 'quantity',
    cell: ({ row }: { row: { original: ProductOwnedClass } }) => row.original.getTotalQuantity()
  },
  {
    header: 'Цена, руб',
    accessorKey: 'unit_price',
    cell: ({ row }: { row: { original: ProductOwnedClass } }) => row.original.getUnitPrice(true)
  },
  {
    header: 'Рекомендуемая розничная цена, руб',
    accessorKey: 'retail_price',
    cell: ({ row }: { row: { original: ProductOwnedClass } }) => row.original.getRetailPrice(true)
  },
  {
    header: 'Статус',
    accessorKey: 'status',
    cell: ({ row }: { row: { original: ProductOwnedClass } }) =>
      row.original.isPublished() ? (
        <StatusBar text="Опубликован" status="delivered" />
      ) : (
        <StatusBar text="Не опубликован" status="awaitPayment" />
      )
  },
  {
    header: '',
    accessorKey: 'redactig',
    cell: () => false && <RedactButton className={s.redact} />
  }
];

export const ProductsListPage: FC<IProps> = ({ mode }) => {
  const router = useRouter();
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  const { data: showcasesData } = useGetShowcasesQuery();
  const showcases = showcasesData ? showcasesData.data : [];

  const { data: productsData } = useGetProductsQuery(null, {
    skip: !['all', 'published', 'not-published'].includes(mode)
  });

  const products = useMemo(
    () => (productsData ? productsData.data.map((p) => plainToInstance(ProductOwnedClass, p)) : []),
    [productsData]
  );

  const [active, setActive] = useState({
    price: false,
    publish: false,
    optionalFilter: false,
    sortBy: false
  });

  const [icon, setIcon] = useState({
    yes: false,
    no: false
  });

  const [filters, setFilters] = useState<TFilters>({
    barcode: false,
    ordered: false,
    title: false,
    bestseller: false,
    count: false,
    retailPrice: false,
    category: false,
    showcase: false,
    articul: false
  });

  const [order, setOrder] = useState({
    yes: false,
    no: false
  });

  const [bestSeller, setBestSeller] = useState({
    yes: false,
    no: false
  });

  const handleFilterToggle = (key: keyof TFilters): void => {
    setFilters((prevFilters: TFilters) => {
      return {
        ...prevFilters,
        [key]: !prevFilters[key]
      };
    });
  };

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.row}>
        <ReturnBackButton
          className={s.returnBack}
          href="/lk/brand"
          linkText="Панель приборов"
          heading="Товары"
        />

        <div className={s.item}>
          <Button preset="secondary">Сортировать продукты</Button>

          <Button preset="secondaryLink" href="/lk/brand/products/import">
            ИМПОРТ / ЭКСПОРТ
          </Button>

          <Button preset="thirdlyLink" href="/lk/brand/products/new">
            ДОБАВИТЬ ТОВАР
          </Button>
        </div>
      </div>

      <div className={s.tabs}>
        <Title
          type="h6"
          className={`${s.item} ${mode === 'all' ? s.active : ''}`}
          onClick={() => router.push('/lk/brand/products')}
        >
          Все
        </Title>

        <Title
          type="h6"
          className={`${s.item} ${mode === 'published' ? s.active : ''}`}
          onClick={() => router.push('/lk/brand/products/published')}
        >
          Опубликовано
        </Title>

        <Title
          type="h6"
          className={`${s.item} ${mode === 'not-published' ? s.active : ''}`}
          onClick={() => router.push('/lk/brand/products/not-published')}
        >
          Не опубликовано
        </Title>

        <Title
          type="h6"
          className={`${s.item} ${mode === 'sold-out' ? s.active : ''}`}
          onClick={() => router.push('/lk/brand/products/sold-out')}
        >
          Распродано
        </Title>

        <Title
          type="h6"
          className={`${s.item} ${mode === 'bestsellers' ? s.active : ''}`}
          onClick={() => router.push('/lk/brand/products/bestsellers')}
        >
          Бестселлеры
        </Title>

        <Title
          type="h6"
          className={`${s.item} ${mode === 'ordered' ? s.active : ''}`}
          onClick={() => router.push('/lk/brand/products/ordered')}
        >
          Заказано
        </Title>
      </div>

      <MobileFilter onClick={() => setIsMobileFilterOpened(!isMobileFilterOpened)} />

      <CommonMobileFilterLayout
        opened={isMobileFilterOpened}
        onClick={() => setIsMobileFilterOpened(!isMobileFilterOpened)}
      >
        <MobileFilterDropdownSortBy />

        <MobileFilterDropdownPrice />

        <MobileFilterDropdownPublish />

        <MobileFilterDropdownOptionalFilters showcases={showcases} />
      </CommonMobileFilterLayout>

      {!products.length && (
        <div className={s.blankOuter}>
          <CardEmptyState
            className="uix-x-widget-card-empty-state"
            label="Нет товаров"
            description="Вы еще не добавили ни одного товара."
          />
        </div>
      )}

      {products.length > 0 && (
        <>
          <div className={s.table}>
            <div className={s.header}>
              <div className={s.item}>
                <InputSearch className={s.input} />
              </div>

              <div className={s.item}>
                <Sort
                  title="Цена"
                  items={sortItems}
                  className={s.sort}
                  onClick={() =>
                    setActive({
                      price: !active.price,
                      optionalFilter: false,
                      publish: false,
                      sortBy: false
                    })
                  }
                />

                {!!active.price && (
                  <SortDropDownItem className={s.sortItem}>
                    <div>
                      <div className={s.sortItems__row}>
                        <SelectUI
                          classNameControl={s.select}
                          options={LoadPageOptions}
                          placeholder="Равно"
                        />

                        <SelectUI
                          classNameControl={s.select}
                          options={profilePageoptions}
                          placeholder="тест"
                        />
                      </div>

                      <Button className="uix-x-button-thirdly">Применить</Button>
                    </div>
                  </SortDropDownItem>
                )}
              </div>

              <div className={s.item}>
                <Sort
                  title="Опубликовано"
                  items={sortItems}
                  className={s.sort2}
                  onClick={() =>
                    setActive({
                      price: false,
                      optionalFilter: false,
                      publish: !active.publish,
                      sortBy: false
                    })
                  }
                />

                {!!active.publish && (
                  <SortDropDownItem className={s.sortItem}>
                    <div className={s.sortItems__row}>
                      <Button
                        className={s.sortBtn}
                        onClick={() => setIcon({ yes: true, no: false })}
                      >
                        {!!icon.yes && <CheckIcon className={s.sortSvg} />}
                        Да
                      </Button>

                      <Button
                        className={s.sortBtn}
                        onClick={() => setIcon({ yes: false, no: true })}
                      >
                        {!!icon.no && <CheckIcon className={s.sortSvg} />}
                        Нет
                      </Button>
                    </div>
                  </SortDropDownItem>
                )}
              </div>

              <div className={s.item}>
                <Sort
                  title="Дополнительные фильтры"
                  items={sortItems}
                  className={s.sort3}
                  onClick={() =>
                    setActive({
                      price: false,
                      publish: false,
                      optionalFilter: !active.optionalFilter,
                      sortBy: false
                    })
                  }
                />

                {!!active.optionalFilter && (
                  <SortDropDownItem className={s.sortItem}>
                    <Text
                      className={s.sortFilterItem}
                      onClick={() => handleFilterToggle('barcode')}
                    >
                      <CaretDownFilledIcon
                        className={filters.barcode ? s.activeSort : s.sortIcon}
                      />
                      Штрихкод
                    </Text>

                    {!!filters.barcode && (
                      <>
                        <SelectUI
                          classNameControl={s.optionalSelect}
                          options={LoadPageOptions}
                          placeholder="Равно"
                        />

                        <Input className={s.sortInput} />
                      </>
                    )}

                    <div>
                      <Text
                        className={s.sortFilterItem}
                        onClick={() => handleFilterToggle('ordered')}
                      >
                        Заказано{' '}

                        <CaretDownFilledIcon
                          className={filters.ordered ? s.activeSort : s.sortIcon}
                        />
                      </Text>

                      {!!filters.ordered && (
                        <div className={s.rowBtnSort}>
                          <Button
                            className={s.sortBtnBig}
                            onClick={() => setOrder({ yes: true, no: false })}
                          >
                            {!!order.yes && <CheckIcon />}
                            Да
                          </Button>

                          <Button
                            className={s.sortBtnBig}
                            onClick={() => setOrder({ yes: false, no: true })}
                          >
                            {!!order.no && <CheckIcon />}
                            Нет
                          </Button>
                        </div>
                      )}
                    </div>

                    <Text className={s.sortFilterItem} onClick={() => handleFilterToggle('title')}>
                      Название
                      <CaretDownFilledIcon className={filters.title ? s.activeSort : s.sortIcon} />
                    </Text>

                    {!!filters.title && (
                      <>
                        <SelectUI
                          classNameControl={s.optionalSelect}
                          options={LoadPageOptions}
                          placeholder="Равно"
                        />

                        <Input className={s.sortInput} />
                      </>
                    )}

                    <Text
                      className={s.sortFilterItem}
                      onClick={() => handleFilterToggle('bestseller')}
                    >
                      Бестселлер{' '}

                      <CaretDownFilledIcon
                        className={filters.bestseller ? s.activeSort : s.sortIcon}
                      />
                    </Text>

                    {!!filters.bestseller && (
                      <div className={s.rowBtnSort}>
                        <Button
                          className={s.sortBtnBig}
                          onClick={() => setBestSeller({ yes: true, no: false })}
                        >
                          {!!bestSeller.yes && <CheckIcon />}
                          Да
                        </Button>

                        <Button
                          className={s.sortBtnBig}
                          onClick={() => setBestSeller({ yes: false, no: true })}
                        >
                          {!!bestSeller.no && <CheckIcon />}
                          Нет
                        </Button>
                      </div>
                    )}

                    <Text className={s.sortFilterItem} onClick={() => handleFilterToggle('count')}>
                      Количество{' '}

                      <CaretDownFilledIcon className={filters.count ? s.activeSort : s.sortIcon} />
                    </Text>

                    {!!filters.count && (
                      <>
                        <SelectUI
                          classNameControl={s.optionalSelect}
                          options={LoadPageOptions}
                          placeholder="Равно"
                        />

                        <Input className={s.sortInput} />
                      </>
                    )}

                    <Text
                      className={s.sortFilterItem}
                      onClick={() => handleFilterToggle('retailPrice')}
                    >
                      Рекомендуемая розничная цена{' '}

                      <CaretDownFilledIcon
                        className={filters.retailPrice ? s.activeSort : s.sortIcon}
                      />
                    </Text>

                    {!!filters.retailPrice && (
                      <>
                        <SelectUI
                          classNameControl={s.optionalSelect}
                          options={LoadPageOptions}
                          placeholder="Равно"
                        />

                        <Input className={s.sortInput} />
                      </>
                    )}

                    <Text
                      className={s.sortFilterItem}
                      onClick={() => handleFilterToggle('category')}
                    >
                      Категория{' '}

                      <CaretDownFilledIcon
                        className={filters.category ? s.activeSort : s.sortIcon}
                      />
                    </Text>

                    {!!filters.category && (
                      <>
                        <Button
                          className={s.sortBtnBig__two}
                          onClick={() => setBestSeller({ yes: true, no: false })}
                        >
                          {!!bestSeller.yes && <CheckIcon />}
                          Все категории
                        </Button>

                        <Button
                          className={s.sortBtnBig__two}
                          onClick={() => setBestSeller({ yes: false, no: true })}
                        >
                          {!!bestSeller.no && <CheckIcon />}
                          только из БД
                        </Button>
                      </>
                    )}

                    <Text
                      className={s.sortFilterItem}
                      onClick={() => handleFilterToggle('showcase')}
                    >
                      Витрина{' '}

                      <CaretDownFilledIcon
                        className={filters.showcase ? s.activeSort : s.sortIcon}
                      />
                    </Text>

                    {!!filters.showcase && (
                      <SelectUI
                        classNameControl={s.optionalSelect}
                        options={LoadPageOptions}
                        placeholder="Выбрать магазин"
                      />
                    )}

                    <Text
                      className={s.sortFilterItem}
                      onClick={() => handleFilterToggle('articul')}
                    >
                      Артикул{' '}

                      <CaretDownFilledIcon
                        className={filters.articul ? s.activeSort : s.sortIcon}
                      />
                    </Text>

                    {!!filters.articul && (
                      <>
                        <SelectUI
                          classNameControl={s.optionalSelect}
                          options={LoadPageOptions}
                          placeholder="Равно"
                        />

                        <Input className={s.sortInput} />
                      </>
                    )}
                  </SortDropDownItem>
                )}
              </div>

              <div className={s.item}>
                <Sort
                  title="Сортировать по "
                  items={sortItems}
                  className={s.sort4}
                  onClick={() =>
                    setActive({
                      price: false,
                      optionalFilter: false,
                      publish: false,
                      sortBy: !active.sortBy
                    })
                  }
                />

                {!!active.sortBy && (
                  <SortDropDownItem className={s.sortItem}>
                    <Text className={s.sortText}>Новые</Text>

                    <Text className={s.sortText}>Старые</Text>

                    <Text className={s.sortText}>Бестселлеры</Text>

                    <Text className={s.sortText}>Кол-во (по возрастанию)</Text>

                    <Text className={s.sortText}>Кол-во (по убыванию)</Text>

                    <Text className={s.sortText}>Цена (по возрастанию)</Text>

                    <Text className={s.sortText}>Цена (по убыванию)</Text>

                    <Text className={s.sortText}>
                      Рекомендуемая розничная цена (по возрастанию)
                    </Text>

                    <Text className={s.sortText}>Рекомендуемая розничная цена (по убыванию)</Text>
                  </SortDropDownItem>
                )}
              </div>
            </div>

            <SimpleTable columns={columnsProductsTable} data={products} />
          </div>

          <div className={s.tableMobile}>
            {products.map((product) => (
              <div className={s.product} key={product.id}>
                <div className={s.productrow}>
                  {!!product.main_photo_file && (
                    <Image src={product.getMainPhotoUrl()} width={40} height={40} alt="" />
                  )}

                  <Link href={product.getFormLink()}>{product.title}</Link>

                  {false && <Checkbox checked className={s.productCheckbox} size="sm" />}

                  {false && <StarEmptyIcon />}
                </div>

                {product.isPublished() ? (
                  <StatusDepProd status="published2" />
                ) : (
                  <StatusDepProd status="notPublished1" />
                )}

                <h6>Витрина</h6>

                <p>{product.getShowcaseName()}</p>

                <div className={s.productRow}>
                  <div>
                    <h6>Кол-во</h6>

                    <p>{product.getTotalQuantity()}</p>
                  </div>

                  <div className={s.end}>
                    <h6>Цена, руб</h6>

                    <p>{product.getUnitPrice(true)}</p>
                  </div>
                </div>

                <h6>Рекомендуемая производителем розничная цена, руб</h6>

                <p>{product.getRetailPrice(true)}</p>

                {false && <RedactButton className={s.redact} />}
              </div>
            ))}

            <SimplePagination />
          </div>
        </>
      )}
    </CommonBrandLayout>
  );
};
