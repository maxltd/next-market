import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './AllCategories.module.scss';
import { ICategory } from '@/fsd/entities/categories/model/types';

interface IProps {
  items: ICategory[];
  className?: string;
}

export const AllCategories: FC<IProps> = ({ items, className }) => (
  <section className={`${className || ''} ${s.allCategoriesSection}`}>
      {items.map((item) => (
        <div key={item.title} className={s.categoryCard}>
          {/*<Link href={item.path || ''}>*/}
          <Link href={item.path ? '/' + `${item.path}` : ''}>
            <Image
              className={s.categoryImage}
              alt="brand-image"
              width={96}
              height={96}
              src={item.image || '/assets/images/stub.png'}
            />

            <Title type="h6" className={s.categoryTitle}>
              {item.title}
            </Title>
          </Link>
        </div>
      ))}
  </section>
);
