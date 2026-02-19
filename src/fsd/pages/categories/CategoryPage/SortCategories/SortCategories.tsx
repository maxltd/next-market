import Link from 'next/link';
import { FC } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './SortCategories.module.scss';

interface IProps {
  categories: ICategory[];
  title?: string;
}

export const SortCategories: FC<IProps> = ({ categories, title }) => (
  <section className={s.container}>
    {
      title === '' ?
        '' :
        <Title type="h3">{title ? title : 'Категории'}</Title>
    }

    <nav>
      {categories.map((category) => (
        <Link className={s.item} key={category.id} href={`/${category.path}`}>
          {category.title}
        </Link>
      ))}
    </nav>
  </section>
);
