import Image from 'next/image';
import { useRouter } from 'next/router';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './404Page.module.scss';

export const ErrorPage: FC = () => {
  const router = useRouter();

  return (
    <section className={s.section}>
      <div className={s.wrapper}>
        <div className={s.content}>
          <Image
            src="/assets/images/404.png"
            alt="404"
            width={389}
            height={207}
            className={s.centeredImage}
          />

          <Title type="h2" className={s.header}>
            Страница не найдена :(
          </Title>

          <p className={s.text}>
            К сожалению, страница, которую вы ищете, не существует или была удалена.
          </p>

          <div className={s.form}>
            <Button
              preset="secondary"
              onClick={() => {
                router.back();
              }}
            >
              НАЗАД
            </Button>

            <Button href="/" preset="thirdlyLink">
              НА ГЛАВНУЮ
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
