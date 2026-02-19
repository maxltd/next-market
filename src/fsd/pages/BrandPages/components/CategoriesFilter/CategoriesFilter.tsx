import { FC, useMemo } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { useGetShowcaseCategoriesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { Checkbox } from '@/fsd/shared/ui';
import { Dropdown } from '@/fsd/shared/ui/Dropdown';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import Slider from '@/uix/components/controls/Slider';

import { QuestionIcon } from '../../BrandAuthorizedUser/icons/QuestionIcon';

import s from './CategoriesFilter.module.scss';

interface IProps {
  showcase: IShowcasePublic | null;
}

export const CategoriesFilter: FC<IProps> = ({ showcase }) => {
  const { data: showcaseCategoriesData } = useGetShowcaseCategoriesQuery(showcase?.id || '', {
    skip: !showcase
  });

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

  return (
    <section className={s.categories}>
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

      {false && (
        <>
          <Dropdown label="Специальное предложение" isActive={true}>
            <div className={s.checkboxGroup}>
              <Checkbox label="Распродажа (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Бестселлеры (0)" className={s.checkbox} />
            </div>
          </Dropdown>

          <Dropdown label="Рекомендуемая производителем розничная цена" isActive={true}>
            <Slider min={0} max={30000} minVal={1000} maxVal={30000} label="Цена" />
          </Dropdown>

          <Dropdown label="Ценности" isActive={true}>
            <div className={s.checkboxGroup}>
              <Checkbox label="Ручная работа (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Органический (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Общественное благо (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Веганский  (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Нетоксичный  (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Природные ресурсы  (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Без жестокости  (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Ноль отходов  (0)" className={s.checkbox} />
            </div>

            <div className={s.checkboxGroup}>
              <Checkbox label="Вторичное сырье (0)" className={s.checkbox} />
            </div>
          </Dropdown>

          <Dropdown
            label={
              <div className={s.QuestionWrapper}>
                <Title type="h4" className={s.title}>
                  Маржа
                </Title>

                <QuestionIcon />
              </div>
            }
          >
            <Slider min={0} max={30000} minVal={1000} maxVal={30000} label="Маржа" />
          </Dropdown>
        </>
      )}
    </section>
  );
};
