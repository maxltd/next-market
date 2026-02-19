import { FC, useMemo } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { IProductOwned } from '@/fsd/entities/products/model/types';
import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { ProductManufacturerShortInfo } from '@/fsd/widgets/products/ProductManufacturerShortInfo';
import { ProductVariantsTable } from '@/fsd/widgets/products/ProductVariantsTable';
import { AlertSimple } from '@/uix/components/alerts/AlertSimple';
import {
  BreadcrumbsSimple,
  TBreadcrumbsSimpleItem
} from '@/uix/components/breadcrumbs/BreadcrumbsSimple';
import { GallerySimple } from '@/uix/widgets/gallery/GallerySimple';

interface IProps {
  showcase: IShowcaseOwnedItem | null;
  product: IProductOwned | null;
  categories: ICategory[];
}

export const LkBrandPreviewProductPage: FC<IProps> = ({ categories, product, showcase }) => {
  const categoriesBreadcrumbs = useMemo(() => {
    const items: TBreadcrumbsSimpleItem[] = [];

    if (product) {
      items.push({ label: product.title || '' });

      let curCategory: ICategory | null = null;

      for (let i = 0; i < 10; ++i) {
        const foundId: string | null = curCategory
          ? (curCategory as ICategory).parent_id
          : product.category_id;

        if (foundId) {
          const category: ICategory | undefined = categories.find((c) => c.id === foundId);

          if (category) {
            curCategory = category;

            items.unshift({
              label: category.parent_id ? category.title : 'Категории товаров',
              href: `/${category.path}`
            });

            continue;
          }
        }

        break;
      }

      items.unshift({ label: 'Главная', href: '/' });
    }

    return items;
  }, [categories, product]);

  return (
    <section className="widget-page-lk-brand-preview-product">
      <AlertSimple
        preset="error"
        text="В настоящее время ваша витрина находится в стадии разработки. Покупатели не могут посещать ее или совершать покупки."
      />

      <BreadcrumbsSimple preset="default" items={categoriesBreadcrumbs} />

      <section className="widget-page-lk-brand-preview-product__cols">
        <section className="widget-page-lk-brand-preview-product__col-left">
          <GallerySimple emptyImagePath="/assets/images/crop.png" files={product?.gallery} />
        </section>

        <section className="widget-page-lk-brand-preview-product__col-right">
          <ProductManufacturerShortInfo
            manufacturerName={showcase?.shop_name || ''}
            manufacturerHref={`/brands/${showcase?.id}`}
            priceMin={showcase?.min_order_sum ?? 100}
            rating={3.5}
          />

          <h2 className="widget-page-lk-brand-preview-product__product-name">{product?.title}</h2>

          {!!product?.variants && <ProductVariantsTable variants={product.variants} />}
        </section>
      </section>
    </section>
  );
};
