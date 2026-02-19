import { plainToInstance } from 'class-transformer';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useMemo, useState } from 'react';
import ReactSlider from 'react-slider';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { ProductOwnedClass } from '@/fsd/entities/products/model/product-owned.class';
import { useGetProductsOfShowcaseQuery } from '@/fsd/entities/products/store/products-owned';
import {
  useGetShowcaseCategoriesQuery,
  useGetShowcaseQuery
} from '@/fsd/entities/showcases/store/showcases-owned-api';
import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { HelpSquareFilledIcon } from '@/fsd/shared/assets/icons/HelpSquareFilledIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { BrandWelcomeScreen } from '@/fsd/widgets/BrandWelcomeScreen';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { ProductsWholesaleGrid } from '@/uix/features/catalog/grids/ProductsWholesaleGrid';
import { getQueryStringParam } from '@/uix/utils/router';

import { SearchIcon } from '../../../../categories/CategoryPage/InputSearch/icons/SearchIcon';
import { BackgroundFooter } from '../ui/BackgroundFooter';

import s from './PreviewProductsPage.module.scss';

export const PreviewProductsPage: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid') ?? '0';

  const { data: showcaseCategoriesData } = useGetShowcaseCategoriesQuery(uid);
  const { data: showcaseData } = useGetShowcaseQuery(uid);
  const { data: productsData } = useGetProductsOfShowcaseQuery(uid);

  const showcase = showcaseData ? showcaseData.data : null;
  const products = useMemo(
    () => (productsData ? productsData.data.map((p) => plainToInstance(ProductOwnedClass, p)) : []),
    [productsData]
  );

  const [isColumnVisible, setIsColumnVisible] = useState(false);

  const [currentAccordion, setCurrentAccordion] = useState<Record<string, boolean>>({
    special: false,
    worth: false,
    price: false,
    profit: false
  });

  const [specialCheckbox, setSpecialCheckbox] = useState<Record<string, boolean>>({
    one: false,
    two: false
  });

  const [worthCheckbox, setWorthCheckbox] = useState<Record<string, boolean>>({
    one: false,
    two: false,
    three: false,
    four: false,
    five: false
  });

  const [sliderValues, setSliderValues] = useState([0, 100]);
  const [sliderValue, setSliderValue] = useState(0);

  const categories = useMemo(() => {
    const result: ICategory[] = [];

    if (showcaseCategoriesData && showcaseCategoriesData.data) {
      const categories = showcaseCategoriesData.data;
      let lastCategory = categories.find((c) => !c.parent_id);

      if (lastCategory) {
        for (let i = 0; i < categories.length; ++i) {
          const category = categories[i];

          if (category.parent_id === lastCategory.id) {
            result.push(category);

            lastCategory = category;

            i = -1;
          }
        }
      }
    }

    return result;
  }, [showcaseCategoriesData]);

  const handleChangeValue = (value: number) => {
    setSliderValue(value);
  };

  const handleChange = (values: number[]) => {
    setSliderValues(values);
  };

  const [sliderValueMin, sliderValueMax] = sliderValues;

  const handleCheckboxWorth = (key: string) => {
    setWorthCheckbox((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCheckboxSpecial = (key: string) => {
    setSpecialCheckbox((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleAccordion = (key: string) => {
    setCurrentAccordion((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <CommonGuestLayout>
      <div className={s.empty} />

      <p className={s.alert}>
        В настоящее время ваша витрина находится в стадии разработки. Покупатели не могут посещать
        ее или совершать покупки.
      </p>

      <div className={s.breadcrumbs}>
        <Link href="/" className={s.mainPage}>
          Главная
        </Link>

        <ChevronLeftIcon className={s.navigateIcon} />

        <span className={s.currentPage}>{showcase?.shop_name}</span>
      </div>

      <BrandWelcomeScreen showcase={showcase} />

      <BackgroundFooter />

      <div className={s.content}>
        <div className={s.left}>
          <h4 className={s.title}>Категории</h4>

          {categories.length > 0 && (
            <>
              <h2 className={s.subtitle}>{categories[0].title}</h2>

              {categories.slice(1).map((c) => (
                <p key={c.id} className={s.text}>
                  {c.title}
                </p>
              ))}
            </>
          )}

          <div className={s.accordionItem} style={{ display: 'none' }}>
            <div className={s.head} onClick={() => handleAccordion('special')}>
              <h4 className={s.title}>Специальное предложение</h4>

              <ChevronDownIcon className={currentAccordion.special ? s.icon : ''} />
            </div>

            <div className={currentAccordion.special ? s.itemShow : s.itemHidden}>
              <div className={s.itemShow}>
                <Checkbox
                  checked={specialCheckbox.one}
                  onChange={() => handleCheckboxSpecial('one')}
                  className={s.checkbox}
                  label="Распродажа (2)"
                  size="sm"
                />

                <Checkbox
                  checked={specialCheckbox.two}
                  onChange={() => handleCheckboxSpecial('two')}
                  className={s.checkbox}
                  label="Бестселлеры  (7)"
                  size="sm"
                />
              </div>
            </div>
          </div>

          <div className={s.accordionItem} style={{ display: 'none' }}>
            <div className={s.head} onClick={() => handleAccordion('worth')}>
              <h4 className={s.title}>Ценности</h4>

              <ChevronDownIcon className={currentAccordion.worth ? s.icon : ''} />
            </div>

            <div className={currentAccordion.worth ? s.itemShow : s.itemHidden}>
              <div className={s.itemShow}>
                <Checkbox
                  checked={worthCheckbox.one}
                  onChange={() => handleCheckboxWorth('one')}
                  className={s.checkbox}
                  label="Ручная работа  (2)"
                  size="sm"
                />

                <Checkbox
                  checked={worthCheckbox.two}
                  onChange={() => handleCheckboxWorth('two')}
                  className={s.checkbox}
                  label="Органический   (7)"
                  size="sm"
                />

                <Checkbox
                  checked={worthCheckbox.three}
                  onChange={() => handleCheckboxWorth('three')}
                  className={s.checkbox}
                  label="Общественное благо   (7)"
                  size="sm"
                />

                <Checkbox
                  checked={worthCheckbox.four}
                  onChange={() => handleCheckboxWorth('four')}
                  className={s.checkbox}
                  label="Веганский   (4)"
                  size="sm"
                />

                <Checkbox
                  checked={worthCheckbox.five}
                  onChange={() => handleCheckboxWorth('five')}
                  className={s.checkbox}
                  label="Нетоксичный   (7)"
                  size="sm"
                />
              </div>
            </div>
          </div>

          <div className={s.accordionItem} style={{ display: 'none' }}>
            <div className={s.head} onClick={() => handleAccordion('price')}>
              <h4 className={s.title}>Рекомендуемая производителем розничная цена</h4>

              <ChevronDownIcon className={currentAccordion.price ? s.icon : ''} />
            </div>

            <div className={currentAccordion.price ? s.itemShow : s.itemHidden}>
              <div className={s.valuesSlider}>
                <div className={s.value}>{sliderValueMin}</div>

                <div className={s.value}>{sliderValueMax}</div>
              </div>

              <ReactSlider
                onChange={handleChange}
                defaultValue={[0, 100]}
                className="horizontal-slider-1"
                thumbClassName="example-thumb"
                trackClassName="example-track"
                renderThumb={(props, state) => <div {...props}>{state.valueNow}</div>}
              />
            </div>
          </div>

          <div className={s.accordionItem} style={{ display: 'none' }}>
            <div className={s.head} onClick={() => handleAccordion('profit')}>
              <h4 className={s.title}>
                <div className={s.popup}>
                  Разница между ценой закупки и рекомендуемой розничной ценой.
                </div>

                Маржа <HelpSquareFilledIcon />
              </h4>

              <ChevronDownIcon className={currentAccordion.profit ? s.icon : ''} />
            </div>

            <div className={currentAccordion.profit ? s.itemShow : s.itemHidden}>
              <ReactSlider
                min={0}
                max={5}
                value={sliderValue}
                onChange={handleChangeValue}
                className="single-point-slider"
                thumbClassName="single-example-thumb"
                trackClassName="single-example-track"
                ariaValuetext="1fas"
                renderThumb={(props) => <div {...props}>{sliderValue}</div>}
              />
            </div>
          </div>
        </div>

        <div className={s.right}>
          <div className={s.tabs}>
            <Link
              href={`/lk/brand/showcases/${showcase?.id}/preview`}
              className={`${s.tab} ${s.active}`}
            >
              Товары
            </Link>

            <Link href={`/lk/brand/showcases/${showcase?.id}/preview/for-order`} className={s.tab}>
              Список для заказов
            </Link>
          </div>

          <div className={s.filters} style={{ display: 'none' }}>
            <div className={s.inputWrapper}>
              <input className={s.input} placeholder="Введите название товара" />

              <SearchIcon />
            </div>

            <div className={s.count}>
              <h6 className={s.heading}>Кол-во товаров:</h6>

              <span>0</span>
            </div>

            <div className={s.sort}>
              <h6 className={s.heading}>Кол-во товаров:</h6>

              <div className={s.column} onClick={() => setIsColumnVisible(!isColumnVisible)}>
                <h6>Избранное</h6>

                {!!isColumnVisible && (
                  <div className={s.subcolumn}>
                    <h6>Цена</h6>

                    <h6>Рейтинг</h6>

                    <h6>Новые</h6>

                    <h6>Старые</h6>

                    <h6>Бестселлеры</h6>

                    <h6>Кол-во(возрастание)</h6>

                    <h6>Кол-во(убывание)</h6>
                  </div>
                )}

                <ChevronDownIcon className={!!isColumnVisible ? s.icon : ''} />
              </div>
            </div>
          </div>

          <ProductsWholesaleGrid
            emptyText="В настоящее время нет результатов, соответствующих выбранным категориям и фильтрам"
            products={products.map((p) => ({
              id: p.id,
              image: p.getMainPhotoUrl(),
              name: p.title,
              price: p.getUnitPrice(true),
              manufacturerPrice: p.getRetailPrice(true),
              inBoxCount: p.number_of_boxes,
              original: p
            }))}
            onFavoriteAdd={() => {}}
            linkGenerator={(p) =>
              `/lk/brand/showcases/${p.original.showcase_id}/preview/products/${p.id}`
            }
          />
        </div>
      </div>
    </CommonGuestLayout>
  );
};
