import Link from 'next/link';
import { FC } from 'react';

import { IBrandAccountPublic } from '@/fsd/entities/brands/model/types';
import { ICategory } from '@/fsd/entities/categories/model/types';
import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { Rating } from '@/fsd/shared/ui/Rating';

import { ProductCardClothShoes } from '../../ProductCardClothShoes/ProductCardClothShoes';
import { ProductInformation } from '../../ProductInformation/ProductInformation';
import { Breadcrumbs } from './Breadcrumbs';
import { ProductSlider } from './ProductSlider';

import s from './InfoProductSectionClothShoes.module.scss';

interface IProps {
  showcase: IShowcasePublic;
  brandAccount: IBrandAccountPublic;
  product: ProductPublicClass;
  categories: ICategory[];
  isDemoMode?: boolean;
}

export const InfoProductSectionClothShoes: FC<IProps> = ({
  showcase,
  product,
  categories,
  isDemoMode
}) => {
  return (
    <section className={s.section}>
      <div className={s.wrapper}>
        <Breadcrumbs categories={categories} product={product} />

        <div className={s.wrapperImage}>
          <div className={s.wrapperContent}>
            <div className={s.productHeading}>
              <div className={s.wrapperBrand}>
                <Link href={`/brands/${showcase.id}`} className={s.active}>
                  {showcase.shop_name}
                </Link>

                <p>X, руб минимум</p>
              </div>

              <Rating />
            </div>

            <ProductSlider product={product} />

            <ProductCardClothShoes
              className={s.productCardMobile}
              showcase={showcase}
              product={product}
              isDemoMode={isDemoMode}
            />

            <ProductInformation showcase={showcase} product={product} isDemoMode={isDemoMode} />
          </div>

          <ProductCardClothShoes
            className={s.productCardDesktop}
            showcase={showcase}
            product={product}
            isDemoMode={isDemoMode}
          />
        </div>
      </div>
    </section>
  );
};
