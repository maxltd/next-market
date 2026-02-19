import Link from 'next/link';
import { FC, useMemo } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './SortUnderSubCategoryName.module.scss';

interface IProps {
  categories: ICategory[];
  hierarhy: ICategory[];
}

export const SortUnderSubCategoryName: FC<IProps> = ({ categories, hierarhy }) => {
  const { rootCategory, lastCategory, subCategories } = useMemo(() => {
    const rootCategory = hierarhy[0];
    const lastCategory = hierarhy[hierarhy.length - 1];
    const subCategories = lastCategory
      ? categories.filter((c) => c.parent_id && c.parent_id === lastCategory.id)
      : [];

    return { rootCategory, lastCategory, subCategories };
  }, [categories, hierarhy]);

  if (!rootCategory || !lastCategory) {
    return null;
  }

  return (
    <nav className={s.nav}>
      <Title type="h3">Категории</Title>

      <div className={s.back}>
        <Link href={`/${rootCategory.path}`}>
          <ArrowRightIcon />

          <Text>Все категории</Text>
        </Link>
      </div>

      {hierarhy.slice(1, -1).map((c) => (
        <div className={s.back} key={c.id}>
          <Link href={`/${c.path}`}>
            <ArrowRightIcon />

            <span>{c.title}</span>
          </Link>
        </div>
      ))}

      <div className={s.bold}>
        <Title type="h5">{lastCategory.title}</Title>
      </div>

      {subCategories.map((c) => (
        <div className={s.item} key={c.id}>
          <Link href={`/${c.path}`}>{c.title}</Link>
        </div>
      ))}
    </nav>
  );
};
