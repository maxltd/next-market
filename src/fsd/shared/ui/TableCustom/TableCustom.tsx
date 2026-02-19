import Image from 'next/image';
import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import { Counter } from '../Counter';

import s from './TableCustom.module.scss';

export interface ITableItems {
  th: string;
}

export const TableCustom: FC = () => (
  <table className={s.table}>
    <thead>
      <tr>
        <th>
          <Text>Название</Text>
        </th>

        <th>
          <Text>Кол-во</Text>
        </th>

        <th>
          <Text>Сумма,руб</Text>
        </th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>
          <div className={s.box}>
            <Image
              className={s.image}
              src={'/assets/images/example-cetagory.png'}
              alt="category-image"
              width={40}
              height={40}
            />

            <div>
              <Title type="h6">Духи №16 - Шафран и Амбра </Title>

              <Text style="p6">Артикул: #327255791981</Text>
            </div>
          </div>
        </td>

        <td>
          <Counter />
        </td>

        <td>
          <Text>10 000</Text>
        </td>
      </tr>

      <tr>
        <td>
          <Text className={s.final}>Итого</Text>
        </td>

        <td></td>

        <td>
          <Text className={s.finalSum}>10 000</Text>
        </td>
      </tr>
    </tbody>
  </table>
);
