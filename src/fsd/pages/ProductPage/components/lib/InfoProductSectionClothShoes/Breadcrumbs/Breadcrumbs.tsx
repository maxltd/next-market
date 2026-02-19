import clsx from 'clsx';
import Link from 'next/link';
import { FC, useMemo } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { IProductOwned, IProductPublic } from '@/fsd/entities/products/model/types';
import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';

import s from './Breadcrumbs.module.scss';

interface IProps {
  product: IProductOwned | IProductPublic;
  categories: ICategory[];
  className?: string;
}

export const Breadcrumbs: FC<IProps> = ({ categories, product, className }) => {
  const categoriesBreadcrumbs = useMemo(() => {
    const list = [];

    let curCategory: ICategory | null = null;

    // todo: переписать
    for (let i = 0; i < 10; ++i) {
      const foundId: string | null = curCategory ? curCategory.parent_id : product.category_id;

      if (foundId) {
        // @ts-ignore
        const category: ICategory | undefined = categories.find((c) => c.id === foundId);

        if (category) {
          curCategory = category;

          list.unshift({
            id: category.id,
            title: category.title,
            path: category.path,
            parentId: category.parent_id
          });

          continue;
        }
      }

      break;
    }

    return list;
  }, [categories, product]);

  return (
    <div className={clsx(s.navigation, className)}>
      <div className={s.linkWrapper}>
        <Link href="/">Главная</Link>

        <ArrowRightIcon />
      </div>

      {categoriesBreadcrumbs.length &&
        categoriesBreadcrumbs.map((breadcrumb) => (
          <div className={s.linkWrapper} key={breadcrumb.id}>
            <Link href={`/${breadcrumb.path}`}>
              {breadcrumb.parentId ? breadcrumb.title : 'Категории товаров'}
            </Link>

            <ArrowRightIcon />
          </div>
        ))}

      <p>{product.title}</p>
    </div>
  );
};
