import Link from 'next/link';
import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../components';
import { Widget } from '../components/Widget/Widget';

import s from './OrdersNewOrderCustomerDetails.module.scss';

const OrdersNewOrderCustomerDetails: FC = () => (
  <CommonBrandLayout>
    <section className={s.section}>
      <ReturnBackButton
        className={s.returnBackButton}
        linkText=" Заказы"
        heading="Создать новый заказ"
      />

      <Widget />

      <div className={s.client}>
        <Title className={s.header__client} type="h5">
          Клиент
        </Title>

        <div className={s.client__content}>
          <div className={s.icon__wrapper}>
            <CheckIcon />

            <p>Электронная почта: th3mono@yandex.ru</p>
          </div>

          <Link className={s.link} href={''}>
            изменить
          </Link>
        </div>
      </div>

      <div className={s.customerDetails}>
        <Title className={s.header__customerDetails} type="h5">
          Детали клиента
        </Title>

        <div className={s.customerDetails__content}>
          <p className={s.text}>
            Вы выбрали клиент, известного THE MONO. У нас информация о компании и адресе этого
            клиента. Мы уточним эту информацию у клиента, когда он получит заказ. Вы получите адрес,
            когда клиент завершит оплату этого заказа.
          </p>

          <div className={s.customerRow}>
            <div className={s.input__wrapper}>
              <Input
                placeholder="Российская Федерация"
                label="Страна"
                className={s.input_country}
              />

              <Input label="НДС" className={s.input} />
            </div>

            <p className={s.description}>
              Данные клиента могут быть просмотрены и изменены продавцом, если это необходимо.
            </p>
          </div>

          <Button preset="thirdlyLink" href="/lk/brand/orders/new-order-customer-products">
            Далее
          </Button>
        </div>
      </div>

      <div className={s.products}>
        <Title className={s.header} type="h5">
          Продукты
        </Title>
      </div>
    </section>

    <Button className="uix-x-button-primary uix-x-button-cancel">Отмена</Button>
  </CommonBrandLayout>
);

export default OrdersNewOrderCustomerDetails;
