import clsx from 'clsx';
import Image from 'next/image';
import { FC, useMemo } from 'react';

import { ProductOwnedClass } from '@/fsd/entities/products/model/product-owned.class';
import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { ProductVariantOwnedClass } from '@/fsd/entities/products/model/product-variant-owned.class';
import { ProductVariantPublicClass } from '@/fsd/entities/products/model/product-variant-public.class';
import { Column, Table as TableUI } from '@/fsd/shared/ui/Table';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Button } from '@/uix/components/buttons/Button';

import { QuantitySelect } from './QuantitySelect';

import s from './ProductsVariantsForOrderWidget.module.scss';

type Row = {
  product: ProductPublicClass | ProductOwnedClass;
  variant: ProductVariantPublicClass | ProductVariantOwnedClass;
};

interface IProps {
  products: ProductPublicClass[] | ProductOwnedClass[];
}

export const ProductsVariantsForOrderWidget: FC<IProps> = ({ products }) => {
  const data = useMemo<Row[]>(
    () =>
      products
        .map((product) => product.getVariants().map((variant) => ({ product, variant })))
        .flat(),
    [products]
  );

  const columns = useMemo<Column<Row>[]>(
    () => [
      {
        title: 'Товар',
        alignLeft: true,
        headerCellClassName: s.columnFirst,
        render: ({ product, variant }) => (
          <div className={s.row}>
            <Image src={product.getMainPhotoUrl()} alt="" width={40} height={40} />

            <div>
              <Text className={s.name}>{product.title}</Text>

              <Text className={s.description}>{variant.propsToString()}</Text>
            </div>
          </div>
        )
      },
      {
        title: 'Цена, руб',
        alignLeft: true,
        headerCellClassName: s.columnSecond,
        render: ({ variant }) => <Text className={clsx(s.name)}>{variant.getUnitPrice(true)}</Text>
      },
      {
        title: 'Рекомендуемая производителем розничная цена, руб',
        alignLeft: true,
        headerCellClassName: s.columnThird,
        render: ({ variant }) => (
          <div className={clsx(s.rowGrid)}>
            <Text>{variant.getRetailPrice(true)}</Text>

            <Text className={s.marga}>{variant.getMargin(true)}</Text>
          </div>
        )
      },
      {
        title: 'Кол-во, шт',
        alignLeft: true,
        render: ({ variant }) => <QuantitySelect quantity={variant.quantity} />
      }
    ],
    []
  );

  return (
    <>
      <div className={s.tableOuter}>
        {data.length ? (
          <TableUI className={s.table} columns={columns} records={data} border />
        ) : (
          <div className={s.result}>
            В настоящее время нет результатов, соответствующих выбранным категориям и фильтрам
          </div>
        )}
      </div>

      <div className={s.mobileCards}>
        {data.length ? (
          data.map(({ product, variant }) => (
            <div className={s.card} key={variant.id}>
              <div className={s.row}>
                <h3>Товар</h3>

                <div>
                  <p>{product.title}</p>

                  <p>{variant.propsToString(' ')}</p>
                </div>
              </div>

              <div className={s.row}>
                <h3>Цена, руб</h3>

                <p> {variant.getUnitPrice(true)}</p>
              </div>

              <div className={s.row}>
                <h3>Рекомендуемая производителем розничная цена, руб</h3>

                <div>
                  <p> {variant.getRetailPrice(true)}</p>

                  <p className={s.margin}>{`КФ маржи ${variant.getMargin(true)}`}</p>
                </div>
              </div>

              <div className={s.row}>
                <h3 onClick={() => Number(variant.quantity) + 1}>Кол-во, шт</h3>

                <div className={s.quanity}>
                  <QuantitySelect quantity={variant.quantity} />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className={s.result}>
            В настоящее время нет результатов, соответствующих выбранным категориям и фильтрам
          </div>
        )}
      </div>

      {false && (
        <div>
          <Button preset="uix-x-button-align-center">ЗАГРУЗИТЬ ЕЩЕ</Button>
        </div>
      )}
    </>
  );
};
