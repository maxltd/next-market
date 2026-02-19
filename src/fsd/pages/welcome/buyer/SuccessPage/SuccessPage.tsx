import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import { SuccessIcon } from './SuccessIcon';

import s from './SuccessPage.module.scss';

export const SuccessPage: FC = () => (
  <WelcomeLayout>
    <section className={s.section}>
      <div className={s.iicon}>
        <SuccessIcon className={s.icon} />
      </div>

      <div className={s.wrapper}>
        <Title type="h3" className={s.header}>
          Хорошие новости!
        </Title>

        <div className={s.content_wrapper}>
          <Title type="h5" className={s.title}>
            Ваша регистрация предварительно одобрена.
          </Title>

          <Text className={s.thetext} style="p3">
            Информация о вашей компании прошла предварительную проверку. Вы можете начать поиск
            новых товаров на THE MONO.
          </Text>

          <Text style="p3" className={s.thetext}>
            В ближайшее время мы проверим вручную некоторые данные вашей компании и, возможно,
            свяжемся с вами для уточнения информации.
          </Text>

          <Button preset="thirdlyLink" href="/">
            Перейти в каталог
          </Button>
        </div>
      </div>
    </section>
  </WelcomeLayout>
);
