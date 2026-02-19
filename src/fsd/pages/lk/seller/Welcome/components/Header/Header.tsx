import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { LogoIcon } from '@/fsd/widgets/Header/icons/LogoIcon';
import { Button } from '@/uix/components/buttons';

import s from './Header.module.scss';

export const Header: FC = () => (
  <header className={s.section}>
    <div className={s.wrapper}>
      <nav className={s.nav}>
        <Link className={s.link_back} href="/lk/brand/showcases/">
          <ArrowRightIcon />
          Назад
        </Link>

        <div className={s.link__wrapper}>
          <Link href={''}>Уже зарегистрировались?</Link>

          <Link className={s.link_login} href={''}>
            Войти здесь
          </Link>
        </div>
      </nav>

      <div className={s.logo}>
        <LogoIcon className={s.theMono} />

        <CloseIcon className={s.closeIcon} />

        <Image src="/assets/images/crop.png" width={74} height={74} alt="crop" />

        <div />
      </div>

      <Title className={s.name_shop} type="h2">
        Магазин &#123;Название Магазина&#125;онлайн
      </Title>

      <p className={s.description}>
        Мы сотрудничаем с THĒ MONO, чтобы продавать нашу продукцию через Интернет и предоставлять
        вам лучший оптовый опыт.
      </p>

      <Button preset="primarySolid" className="uix-x-button-align-center">
        НАЧАТЬ ПОКУПКИ
      </Button>
    </div>
  </header>
);
