import Image from 'next/image';
import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Counter } from '@/fsd/shared/ui/Counter';
import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../components';
import { Widget } from '../components/Widget/Widget';
import { MobileTable } from './ui/MobileTable';

import s from './OrdersWewOrderCustomerCart.module.scss';

export const OrdersWewOrderCustomerCart: FC = () => (
  <CommonBrandLayout>
    <ReturnBackButton linkText="Заказы" heading="Создать новый заказ" />

    <Widget />

    <div className={s.columns}>
      <div className={s.column}>
        <div className={s.columnItem}>
          <div className={s.columnHeader}>
            <Text>Клиент</Text>
          </div>

          <div className={s.columnBody}>
            <div className={s.box}>
              <div className={s.boxRow}>
                <CheckIcon />

                <Text>Электронная почта: th3mono@yandex.ru</Text>
              </div>

              <Text className={s.changeButton}>изменить</Text>
            </div>
          </div>
        </div>

        <div className={s.columnItem}>
          <div className={s.columnHeader}>
            <Text>Детали клиента</Text>
          </div>

          <div className={s.columnBody}>
            <div className={s.box}>
              <div className={s.boxRow}>
                <CheckIcon />

                <Text>Информация о клиенте созранена</Text>
              </div>

              <Text className={s.changeButton}>изменить</Text>
            </div>
          </div>
        </div>

        <div className={s.columnItem}>
          <div className={s.columnHeader}>
            <Text>Продукты</Text>
          </div>

          <div className={s.columnBody}>
            <Text className={s.grayText}>Поиск по названию товара, артикулу, штрих-коду</Text>

            <Input className={s.input} />

            <div className={s.catalogItem}>
              <div className={s.box}>
                <Image
                  className={s.image}
                  src="/assets/images/example-cetagory.png"
                  alt="category-image"
                  width={40}
                  height={40}
                />

                <div>
                  <Title type="h6">Духи №16 - Шафран и Амбра </Title>

                  <Text style="p6">Артикул: #327255791981</Text>
                </div>
              </div>

              <Button className="primary" preset="secondary">
                Добавить
              </Button>

              <Button className="specialNew" preset="secondary">
                +
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className={s.column}>
        <div className={s.columnItem}>
          <div className={s.columnHeader}>
            <Text>Корзина</Text>
          </div>

          <div className={s.columnBody}>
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

            <MobileTable />

            <Checkbox className={s.checkbox} label="Не взымать плату за доставку" size="sm" />

            <Button className="uix-x-button-thirdly special">СОЗДАТЬ ЗАКАЗ</Button>
          </div>
        </div>
      </div>
    </div>

    <Button className="uix-x-button-secondary uix-x-button-cancel uix-x-button-margin-top-large">
      ОТМЕНА
    </Button>
  </CommonBrandLayout>
);
