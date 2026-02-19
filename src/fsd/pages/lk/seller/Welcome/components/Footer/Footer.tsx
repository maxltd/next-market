import Image from 'next/image';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './Footer.module.scss';

export const Footer: FC = () => (
  <section className={s.section}>
    <div className={s.wrapper}>
      <Title className={s.header} type="h2">
        Готовы делать покупки на &#123;Название Магазина&#125;?
      </Title>

      <Image
        className={s.image}
        src={'/assets/images/crop.png'}
        width={74}
        height={74}
        alt="crop"
      />

      <p className={s.description}>
        Присоединяйтесь к THE MONO уже cегодня и
        <strong> получите скидку 10% на все заказы в течении первых 30 дней</strong>
      </p>

      <Button className="uix-x-button-align-center" preset="primarySolid">
        НАЧАТЬ ПОКУПКИ
      </Button>
    </div>
  </section>
);
