import { FC } from 'react';

import { IProductPublic } from '@/fsd/entities/products/model/types';
import { Button } from '@/uix/components/buttons';

import { CardProduct } from '../CardProduct/CardProduct';

import s from './CardProductSection.module.scss';

interface IProps {
  products: IProductPublic[];
}

export const CardProductSection: FC<IProps> = ({ products }) => (
  <section className={s.section}>
    <div className={s.wrapper}>
      {products.map((p) => (
        <CardProduct
          // className={s.myproduct}
          key={p.id}
          id={p.id}
          image={p.main_photo_file?.path || null}
          title={p.title}
          unitPrice={p.unit_price}
          retailPrice={p.retail_price}
        />
      ))}
    </div>

    {false && (
      <div className={s.LoadMoreBtn}>
        <Button preset="secondary">ЗАГРУЗИТЬ ЕЩЁ</Button>
      </div>
    )}
  </section>
);
