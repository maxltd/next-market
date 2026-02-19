import clsx from 'clsx';
import { Dispatch, FC, SetStateAction, useCallback, useMemo } from 'react';

import { IProductPublic, IProductVariantPublic } from '@/fsd/entities/products/model/types';
import { CheckmarkIcon } from '@/fsd/shared/assets/icons/CheckmarkIcon';
import { CircleXField } from '@/fsd/shared/assets/icons/CircleXField';
import { PlusIcon } from '@/fsd/shared/assets/icons/PlusIcon';
import { Input } from '@/fsd/shared/ui/Input';
import { MinusIcon } from '@/fsd/shared/ui/Modal/OrderDetailsModal/icons/MinusIcon';
import { Column, Table } from '@/fsd/shared/ui/Table';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { formatPriceSimple } from '@/uix/utils/formatters';

import s from './ProductTable.module.scss';

type TSizeCount = Record<string, number>;

interface IProps {
  className?: string;
  setCount: Dispatch<SetStateAction<TSizeCount>>;
  count: TSizeCount;
  product: IProductPublic;
}

export const ProductTable: FC<IProps> = ({ className, setCount, count, product }) => {
  const handlePlusClick = useCallback(
    (key: string, max: number | null) => {
      setCount((prevCount) => ({
        ...prevCount,
        [key]: Math.min((prevCount[key] ?? 0) + 1, max ?? 0)
      }));
    },
    [setCount]
  );

  const handleMinusClick = useCallback(
    (key: string) => {
      setCount((prevCount) => ({
        ...prevCount,
        [key]: Math.max((prevCount[key] ?? 0) - 1, 0)
      }));
    },
    [setCount]
  );

  const variants = useMemo(
    () =>
      product.variants?.filter((v) => (product.has_variants ? !v.is_primary : v.is_primary)) || [],
    [product]
  );

  const columns: Column<IProductVariantPublic>[] = useMemo(
    () => [
      {
        title: 'Вариант',
        alignLeft: true,
        bodyCellClassName: s.bodyFirstCell,
        render: (item) => (
          <Text className={clsx(!item.quantity && s.disabled)}>
            {product.has_variants
              ? [item.size, item.color, item.material, item.other].filter(Boolean).join(' - ')
              : product.title}
          </Text>
        )
      },
      {
        title: 'Кол-во',
        render: (item) => (
          <div className={clsx(s.count, !item.quantity && s.disabled)}>
            <MinusIcon onClick={() => handleMinusClick(item.id)} />

            <Input
              className={s.input}
              formFieldClassName={s.inputFormField}
              value={(count[item.id] || 0) + ''}
              onChange={(quanity) => {
                const parsed = parseInt(quanity);

                setCount((prevCount) => ({
                  ...prevCount,
                  [item.id]: Math.min(isNaN(parsed) ? 0 : parsed, item.quantity)
                }));
              }}
            />

            <PlusIcon onClick={() => handlePlusClick(item.id, item.quantity)} />
          </div>
        )
      },
      {
        title: 'Цена, руб',
        alignRight: true,
        render: (item) => (
          <Text className={clsx(!item.quantity && s.disabled)}>
            {formatPriceSimple(item.unit_price)}
          </Text>
        )
      },
      {
        title: 'Рекомендуемая розничная цена, руб',
        alignLeft: true,
        render: (item) => (
          <Text className={clsx(!item.quantity && s.disabled)}>
            {formatPriceSimple(item.retail_price)}
          </Text>
        )
      },
      {
        title: 'Cклад',
        render: (item) =>
          !item.quantity ? (
            <CircleXField className={s.circleXField} />
          ) : (
            <CheckmarkIcon className={s.checkmarkIcon} />
          )
      }
    ],
    [count, product, handleMinusClick, handlePlusClick, setCount]
  );

  const columnsMobile: Column<IProductVariantPublic>[] = useMemo(
    () => [
      {
        title: 'Размер',
        alignLeft: true,
        bodyCellClassName: s.bodyFirstCell,
        render: (item) => (
          <div className={s.row}>
            {!item.quantity ? (
              <CircleXField className={s.circleXField} />
            ) : (
              <CheckmarkIcon className={s.checkmarkIcon} />
            )}

            <Text className={clsx(!item.quantity && s.disabled)}>{item.size}</Text>
          </div>
        )
      },
      {
        title: 'Цена, руб',
        alignLeft: true,
        bodyCellClassName: s.bodyCell,
        render: (item) => (
          <Text className={clsx(!item.quantity && s.disabled)}>
            {formatPriceSimple(item.unit_price)}
          </Text>
        )
      },
      {
        title: 'Рекомендуемая розничная цена, руб',
        alignLeft: true,
        bodyCellClassName: s.bodyCell,
        render: (item) => (
          <div className={s.retail_row}>
            <Text className={clsx(!item.quantity && s.disabled)}>
              {formatPriceSimple(item.retail_price)}
            </Text>

            <div className={clsx(s.count, !item.quantity && s.disabled)}>
              <MinusIcon onClick={() => handleMinusClick(item.id)} />

              <Input
                className={s.input}
                formFieldClassName={s.inputFormField}
                value={(count[item.id] || 0) + ''}
                onChange={(quanity) => {
                  const parsed = parseInt(quanity);

                  setCount((prevCount) => ({
                    ...prevCount,
                    [item.id]: Math.min(isNaN(parsed) ? 0 : parsed, item.quantity)
                  }));
                }}
              />

              <PlusIcon onClick={() => handlePlusClick(item.id, item.quantity)} />
            </div>
          </div>
        )
      }
    ],
    [count, handleMinusClick, handlePlusClick, setCount]
  );

  return (
    <>
      <div className={clsx(s.tableProduct, className)}>
        <Table columns={columns} records={variants} headerRowClassName={s.headerRowClassName} />
      </div>

      <div className={s.tableMobile}>
        <Table
          columns={columnsMobile}
          records={variants}
          headerRowClassName={s.headerRowClassName}
        />
      </div>
    </>
  );
};
