import Link from 'next/link';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import Image from 'next/image';
import s from './Widget.module.scss';

export const Widget: FC = () => (
  <section className={s.widget}>
    <div className={s.contentWrapper}>
      <Title type="h4">Создайте новый заказ и оправьте его продавцу</Title>

      <p className={s.text}>
        создавайте заказы и отправляйте их своим клиентам (также клиентам, не являющимся клиентами
        THE MONO). Клиенты получат электронное письмо с деталями заказа и ссылкой для оплаты. Как
        только продавец подтвердит заказ, вы сможете обработать его как обычный заказ THE MONO.
        Клиенты могут завершить заказ без регистрации в THE MONO.
      </p>

      <div className={s.widget__conditions}>
        <Title type="h5">Условия для вас:</Title>

        <p>&#183; Вы платите комиссию 6%</p>

        <p>&#183; Мы покрываем расходы на оплату</p>
      </div>

      <Link className={s.link} href={'#'}>
        Узнать больше о создании заказа
      </Link>
    </div>

    <Image
      className={s.image}
      src="/assets/images/ordersNewOrderCustomerDetails.png"
      alt="image"
      width={282}
      height={282}
    />
  </section>
);
