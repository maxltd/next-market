import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { ReturnBackButton } from '../components';
import { Widget } from '../components/Widget/Widget';

import s from './OrdersNewOrderCustomerProducts.module.scss';

const OrdersNewOrderCustomerProducts: FC = () => (
  <CommonBrandLayout>
    <section className={s.section}>
      <ReturnBackButton
        className={s.returnBackButton}
        linkText="Заказы"
        heading="Создать новый заказ"
      />

      <Widget />

      <div className={s.dynamic_table}>
        <Title className={s.header} type="h5">
          Клиент
        </Title>

        <div className={s.content}>
          <div className={s.icon__wrapper}>
            <CheckIcon />

            <p>Электронная почта: th3mono@yandex.ru</p>
          </div>

          <Link className={s.link} href={'#'}>
            изменить
          </Link>
        </div>
      </div>

      <div className={s.dynamic_table}>
        <Title className={s.header} type="h5">
          Детали клиента
        </Title>

        <div className={s.content}>
          <div className={s.icon__wrapper}>
            <CheckIcon />

            <p>Информация о клиенте созранена</p>
          </div>

          <Link className={s.link} href={''}>
            изменить
          </Link>
        </div>
      </div>

      <div className={s.products}>
        <Title className={s.header} type="h5">
          Продукты
        </Title>

        <div className={s.product__content}>
          <SmartTextField preset="input" label="Поиск по названию товара, артикулу, штрих-коду" />

          <div className={s.item}>
            <div className={s.wrapper}>
              <Image
                src={'/assets/images/example-cetagory.png'}
                width={40}
                height={40}
                alt="product"
              />

              <div className={s.content}>
                <Title type="h5">Духи №16 - Шафран и Амбра </Title>

                <p>Артикул: #327255791981</p>
              </div>
            </div>

            <Button className="uix-x-button-primary">Добавить</Button>

            <Button preset="secondary">+</Button>
          </div>
        </div>
      </div>
    </section>

    <Button className="uix-x-button-primary uix-x-button-cancel">Отмена</Button>
  </CommonBrandLayout>
);

export default OrdersNewOrderCustomerProducts;
