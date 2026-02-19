import { FC, useMemo } from 'react';

import { IProductVariantPublic } from '@/fsd/entities/products/model/types';
import { Column, Table } from '@/fsd/shared/ui/Table';

import { getCharacteristics } from './listOfCharacteristics';

import s from './CharacteristicsTable.module.scss';

interface IProps {
  country: string | undefined;
  variant: IProductVariantPublic | null;
}

type Row = {
  title: string;
  value: string;
}

const columns: Column<Row>[] = [
  {
    title: '',
    alignLeft: true,
    render: (item) => <p>{item.title}</p>
  },
  {
    title: '',
    alignLeft: true,
    render: (item) => <p>{item.value}</p>
  }
];

export const CharacteristicsTable: FC<IProps> = ({country, variant}) => {
  const data = useMemo(
    () => {
      const list = [];

      if (country) {
        list.push({
          title: 'Страна производства',
          value: country,
        })
      }

      if (variant) {
        const characteristicsList = getCharacteristics(variant) as Row[];

        list.push(...characteristicsList);
      }

      return list;
    },
    [country, variant]
  );

  return (
    <Table
      className={s.table}
      columns={columns}
      records={data}
      fixed
      withoutHeader
      striped
    />
  );
};
