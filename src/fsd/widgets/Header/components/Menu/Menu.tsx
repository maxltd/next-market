import Image from 'next/image';
import Link from 'next/link';
import { FC, useEffect, useMemo, useState } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { useGetBestShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './Menu.module.scss';

interface IProps {
  className?: string;
  categories: ICategory[];
}

export const Menu: FC<IProps> = ({ className = '', categories }) => {
  const { data: bestShowcasesData } = useGetBestShowcasesQuery();

  const [selectedMenuItem, setSelectedMenuItem] = useState<string>('');

  const bestShowcasesPool = bestShowcasesData ? bestShowcasesData.data : [];
  const bestShowcases =
    bestShowcasesPool.find((p) => p.category_id === selectedMenuItem)?.showcases ?? [];

  const firstLevelCategories = useMemo(() => {
    const firstZeroLevelCategory = categories.find((c) => !c.parent_id);

    return firstZeroLevelCategory
      ? categories.filter((category) => category.parent_id === firstZeroLevelCategory.id)
      : [];
  }, [categories]);

  const { firstColumnItems, secondColumnItems } = useMemo(() => {
    const filteredCategories = categories.filter(
      (category) => category.parent_id === selectedMenuItem
    );

    return {
      firstColumnItems: filteredCategories.slice(0, 12),
      secondColumnItems: filteredCategories.slice(12)
    };
  }, [categories, selectedMenuItem]);

  useEffect(() => {
    if (firstLevelCategories.length) {
      setSelectedMenuItem(firstLevelCategories[0].id);
    }
  }, [firstLevelCategories]);

  return (
    <section className={`${s.menu} ${className}`}>
      <div className={s.column}>
        <div className={s.item}>
          <Title type="h5" className={s.mainCategoriesHeading}>
            Категории
          </Title>

          {firstLevelCategories.map((category) => (
            <Link
              className={`${s.category} ${
                category.id === selectedMenuItem ? s.categoryActive : ''
              }`}
              onMouseEnter={() => setSelectedMenuItem(category.id)}
              key={category.id}
              href={`/${category.path}`}
            >
              <Image
                className={s.image}
                src={category.image || '/assets/images/menu-category.jpg'}
                alt={category.title}
                width={32}
                height={32}
              />

              <p>{category.title}</p>

              <ChevronLeftIcon />
            </Link>
          ))}
        </div>

        <div className={s.subcategory}>
          {firstColumnItems.length > 0 && (
            <div className={s.columnCategory}>
              <h5 className={s.title}>Подкатегории</h5>

              {firstColumnItems.map(({ title, id, path }) => (
                <Link href={`/${path}`} key={id} className={s.subtitle}>
                  {title}
                </Link>
              ))}
            </div>
          )}

          {secondColumnItems.length > 0 && (
            <div className={s.columnCategory}>
              {secondColumnItems.map(({ title, id, path }) => (
                <Link href={`/${path}`} key={id} className={s.subtitle}>
                  {title}
                </Link>
              ))}
            </div>
          )}

          <div className={s.columnBrand}>
            {bestShowcases.length > 0 && (
              <>
                <h5 className={s.title}>Лучшие бренды</h5>

                {bestShowcases.map((showcase) => (
                  <Link href={`/brands/${showcase.id}`} className={s.flex} key={showcase.id}>
                    <Image
                      className={s.circle}
                      src={showcase.logo_file?.path || '/assets/images/crop.png'}
                      alt=""
                      width={42}
                      height={42}
                    />

                    <span className={s.subtitle}>{showcase.shop_name}</span>
                  </Link>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
